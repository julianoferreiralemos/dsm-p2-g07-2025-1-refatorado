const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const db = require('../config/db');
const User = require('../models/User');
const users = require('../models/User');

exports.signup = async (req, res) => {
  const { fullName, birthDate, email, address, cpf, password } = req.body;

  try {
   
    const onlyDigits = (v) => String(v || '').replace(/\D/g, '');
    const cpfDigits = onlyDigits(cpf);
    const strongPwd = /[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password) && password?.length >= 8;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '');

    if (!fullName || !birthDate || !emailOk || !address || cpfDigits.length !== 11 || !strongPwd) {
      return res.status(400).json({ message: 'Dados inválidos.' });
    }

    db.query(`SELECT id FROM ${users} WHERE cpf = ?`, [cpfDigits], async (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
      }

      if (results.length > 0) {
        return res.status(400).json({ message: 'Usuário já cadastrado com este CPF.' });
      }

 
      const hashedPassword = await bcrypt.hash(password, 10);

      db.query(
        `INSERT INTO ${users} (full_name, birth_date, email, address, cpf, password) VALUES (?, ?, ?, ?, ?, ?)`,
        [fullName, birthDate, email, address, cpfDigits, hashedPassword],
        (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: 'Server error' });
        }

          res.status(201).json({ message: 'Cadastro realizado com sucesso!' });
        }
      );
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  const { cpf, password } = req.body;

  try {
    db.query(`SELECT * FROM ${users} WHERE cpf = ?`, [cpf], async (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
      }

      if (results.length === 0) {
        return res.status(400).json({ message: 'Usuário não encontrado.' });
      }

      const user = results[0];
      
     
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) return res.status(400).json({ message: 'Senha incorreta.' });

      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

      res.status(200).json({ message: 'Login successful!', token });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
