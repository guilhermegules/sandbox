package entities

import (
	"image/color"
	"math"
	"topdown-shooter/window"

	"github.com/hajimehoshi/ebiten/v2"
)

type Player struct {
	X, Y               float64
	Speed              float64
	Width              float64
	Height             float64
	AimingAngleRadians float64
}

func NewPlayer(x, y float64) *Player {
	return &Player{
		X:      x,
		Y:      y,
		Speed:  200,
		Width:  32,
		Height: 32,
	}
}

func (p *Player) Update(deltaTime float64) {
	var directionX float64
	var directionY float64

	if ebiten.IsKeyPressed(ebiten.KeyW) {
		directionY -= 1
	}

	if ebiten.IsKeyPressed(ebiten.KeyS) {
		directionY += 1
	}

	if ebiten.IsKeyPressed(ebiten.KeyA) {
		directionX -= 1
	}

	if ebiten.IsKeyPressed(ebiten.KeyD) {
		directionX += 1
	}

	// Normalize direction to prevent faster diagonal movement
	directionLength := math.Hypot(directionX, directionY)

	if directionLength > 0 {
		directionX = directionX / directionLength
		directionY = directionY / directionLength
	}

	p.X += directionX * p.Speed * deltaTime
	p.Y += directionY * p.Speed * deltaTime

	p.clampToScreenBounds()
	p.updateAimingDirection()
}

func (p *Player) Draw(screen *ebiten.Image) {
	playerImage := ebiten.NewImage(int(p.Width), int(p.Height))
	playerImage.Fill(color.RGBA{0, 200, 255, 255})

	options := &ebiten.DrawImageOptions{}
	options.GeoM.Translate(-p.Width/2, -p.Height/2)
	options.GeoM.Rotate(p.AimingAngleRadians)
	options.GeoM.Translate(
		p.X+p.Width/2,
		p.Y+p.Height/2,
	)

	screen.DrawImage(playerImage, options)
}

func (p *Player) updateAimingDirection() {
	mouseX, mouseY := ebiten.CursorPosition()

	playerCenterX := p.X + p.Width/2
	playerCenterY := p.Y + p.Height/2

	directionX := float64(mouseX) - playerCenterX
	directionY := float64(mouseY) - playerCenterY

	p.AimingAngleRadians = math.Atan2(directionY, directionX)
}

func (p *Player) clampToScreenBounds() {
	if p.X < 0 {
		p.X = 0
	}

	if p.Y < 0 {
		p.Y = 0
	}

	if p.X+p.Width > window.ScreenWidth {
		p.X = window.ScreenWidth - p.Width
	}

	if p.Y+p.Height > window.ScreenHeight {
		p.Y = window.ScreenHeight - p.Height
	}
}
