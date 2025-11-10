package main

import (
	"fmt"
)

func factorial(n int) int {
	if n == 0 || n == 1 {
		return 1
	}
	return n * factorial(n-1)
}

func main() {
	var num int
	fmt.Print("Digite um número: ")
	fmt.Scan(&num)
	fmt.Printf("Fatorial de %d é %d\n", num, factorial(num))
}
