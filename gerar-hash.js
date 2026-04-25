const bcrypt = require('bcrypt');

const senha = '123456'; // senha simples para testar

bcrypt.hash(senha, 10).then(hash => {
  console.log('HASH GERADO:');
  console.log(hash);
});
