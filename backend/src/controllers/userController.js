const db = require('../config/db');
const users = require('../models/User');
const User = require('../models/User');

exports.getProfile = async (req, res) => {
  try {
    db.query(`SELECT id, full_name, birth_date, email, address, cpf FROM ${users} WHERE id = ?`, [req.user.id], (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
      }

      if (results.length === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.status(200).json(results[0]);
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateProfile = async (req, res) => {
  const { fullName, birthDate, email, address } = req.body;
  try {
    db.query(
      `UPDATE ${users} SET full_name = ?, birth_date = ?, email = ?, address = ? WHERE id = ?`,
      [fullName, birthDate, email, address, req.user.id],
      (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: 'Server error' });
        }
        return res.status(200).json({ message: 'Perfil atualizado com sucesso.' });
      }
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
