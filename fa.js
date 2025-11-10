function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});

readline.question("Digite um número: ", (num) => {
  num = parseInt(num);
  console.log(`Fatorial de ${num} é ${factorial(num)}`);
  readline.close();
});
