package game

import (
	"image/color"
	"topdown-shooter/entities"
	"topdown-shooter/utils"
	"topdown-shooter/window"

	"github.com/hajimehoshi/ebiten/v2"
	"github.com/hajimehoshi/ebiten/v2/inpututil"
)

type Game struct {
	player  *entities.Player
	bullets []*entities.Bullet
}

func (g *Game) Update() error {
	g.player.Update(utils.FixedDeltaTime)

	if inpututil.IsMouseButtonJustPressed(ebiten.MouseButtonLeft) {
		g.spawnBullet()
	}

	g.updateBullets()
	return nil
}

func NewGame() *Game {
	return &Game{
		player: entities.NewPlayer(window.ScreenWidth/2-16, window.ScreenHeight/2-16),
	}
}

func (g *Game) Draw(screen *ebiten.Image) {
	screen.Fill(colorBackground())

	for _, bullet := range g.bullets {
		bullet.Draw(screen)
	}

	g.player.Draw(screen)
}

func (g *Game) Layout(outsideWidth, outsideHeight int) (int, int) {
	return window.ScreenWidth, window.ScreenHeight
}

func WindowStart() {
	ebiten.SetWindowSize(window.ScreenWidth, window.ScreenHeight)
	ebiten.SetWindowTitle("Top-Down Shooter")
}

func colorBackground() color.Color {
	return color.RGBA{
		R: 20,
		G: 20,
		B: 20,
		A: 255,
	}
}

func (g *Game) spawnBullet() {
	playerCenterX := g.player.X + g.player.Width/2
	playerCenterY := g.player.Y + g.player.Height/2

	bullet := entities.NewBullet(
		playerCenterX,
		playerCenterY,
		g.player.AimingAngleRadians,
	)

	g.bullets = append(g.bullets, bullet)
}

func (g *Game) updateBullets() {
	activeBullets := g.bullets[:0]

	for _, bullet := range g.bullets {
		bullet.Update(utils.FixedDeltaTime)
		if bullet.IsAlive {
			activeBullets = append(activeBullets, bullet)
		}
	}

	g.bullets = activeBullets
}
