package entities

import (
	"image/color"
	"math"
	"topdown-shooter/window"

	"github.com/hajimehoshi/ebiten/v2"
)

type Bullet struct {
	PositionX float64
	PositionY float64
	VelocityX float64
	VelocityY float64
	Speed     float64
	Radius    float64
	IsAlive   bool
}

const (
	speed  = 600
	radius = 4
)

func NewBullet(startX, startY, directionAngleRadians float64) *Bullet {
	return &Bullet{
		PositionX: startX,
		PositionY: startY,
		VelocityX: math.Cos(directionAngleRadians) * speed,
		VelocityY: math.Sin(directionAngleRadians) * speed,
		Speed:     speed,
		Radius:    radius,
		IsAlive:   true,
	}
}

func (b *Bullet) Update(deltaTime float64) {
	b.PositionX += b.VelocityX * deltaTime
	b.PositionY += b.VelocityY * deltaTime

	if b.isOffScreen() {
		b.IsAlive = false
	}
}

func (b *Bullet) Draw(screen *ebiten.Image) {
	bulletImage := ebiten.NewImage(int(b.Radius*2), int(b.Radius*2))
	bulletImage.Fill(color.RGBA{255, 240, 200, 255})

	drawOptions := &ebiten.DrawImageOptions{}
	drawOptions.GeoM.Translate(
		b.PositionX-b.Radius,
		b.PositionY-b.Radius,
	)

	screen.DrawImage(bulletImage, drawOptions)
}

func (b *Bullet) isOffScreen() bool {
	return b.PositionX < 0 ||
		b.PositionY < 0 ||
		b.PositionX > window.ScreenWidth ||
		b.PositionY > window.ScreenHeight
}
