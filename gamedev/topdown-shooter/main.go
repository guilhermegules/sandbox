package main

import (
	"log"
	"topdown-shooter/game"

	"github.com/hajimehoshi/ebiten/v2"
)

func main() {
	game.WindowStart()
	game := game.NewGame()

	if err := ebiten.RunGame(game); err != nil {
		log.Fatal(err)
	}
}
