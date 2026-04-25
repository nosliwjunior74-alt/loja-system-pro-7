const bcrypt = require('bcrypt');

// 👉 senha que você quer usar
const senha = '123456';

bcrypt.hash(senha, 10).then(hash => {
  console.log('HASH GERADO:');
  console.log(hash);
}).catch(err => {
  console.error(err);
});
