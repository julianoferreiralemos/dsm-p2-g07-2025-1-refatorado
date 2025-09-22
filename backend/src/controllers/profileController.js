const bcrypt = require('bcryptjs');
const db = require('../config/db');
const User = require('../models/User');


exports.updateProfile = async (req, res) => {
  try {
      const userId = req.user.id;
      const { full_name, birth_date, address } = req.body;

      console.log('ID do usuário logado:', userId);
      console.log('Dados recebidos do frontend:', { full_name, birth_date, address });

      const updateFields = [];
      const updateValues = [];

      if (full_name !== undefined && full_name !== null && full_name !== '') {
          updateFields.push('full_name = ?');
          updateValues.push(full_name);
      }
      
      if (birth_date !== undefined && birth_date !== null && birth_date !== '') {
          updateFields.push('birth_date = ?');
          updateValues.push(birth_date);
      }
      
      if (address !== undefined && address !== null && address !== '') {
          updateFields.push('address = ?');
          updateValues.push(address);
      }

      if (updateFields.length === 0) {
          return res.status(400).json({ message: 'Nenhum campo para atualizar foi fornecido.' });
      }

      const query = `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`;
      updateValues.push(userId);

      db.query(query, updateValues, (err, result) => {
          if (err) {
              console.error(err);
              return res.status(500).json({ message: 'Erro no servidor' });
          }
          if (result.affectedRows === 0) {
              return res.status(404).json({ message: 'Usuário não encontrado ou dados não alterados.' });
          }
          return res.status(200).json({ message: 'Perfil atualizado com sucesso!' });
      });
  } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Erro no servidor' });
  }
};



exports.changePassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    
    try {
        db.query(`SELECT password FROM users WHERE id = ?`, [req.user.id], async (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: 'Erro no servidor' });
            }
            
            if (results.length === 0) {
                return res.status(404).json({ message: 'Usuário não encontrado' });
            }
            
            const user = results[0];
            const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password);
            
            if (!isCurrentPasswordValid) {
                return res.status(400).json({ message: 'Senha atual incorreta' });
            }
            
            
            const strongPwd = /[A-Z]/.test(newPassword) && /[0-9]/.test(newPassword) && /[^A-Za-z0-9]/.test(newPassword) && newPassword?.length >= 8;
            if (!strongPwd) {
                return res.status(400).json({ message: 'Nova senha deve ter pelo menos 8 caracteres, incluindo maiúscula, número e símbolo' });
            }
            
           
            const hashedNewPassword = await bcrypt.hash(newPassword, 10);
            
          
            db.query(
                `UPDATE users SET password = ? WHERE id = ?`,
                [hashedNewPassword, req.user.id],
                (err, result) => {
                    if (err) {
                        console.error(err);
                        return res.status(500).json({ message: 'Erro no servidor' });
                    }
                    return res.status(200).json({ message: 'Senha alterada com sucesso!' });
                }
            );
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro no servidor' });
    }
};