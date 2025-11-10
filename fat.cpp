#include <iostream>
using namespace std;

int factorial(int n) {
  if (n == 0 || n == 1)
    return 1;
  return n * factorial(n - 1);
}

int main() {
  int num;
  cout << "Digite um número: ";
  cin >> num;
  cout << "Fatorial de " << num << " é " << factorial(num) << endl;
  return 0;
}
