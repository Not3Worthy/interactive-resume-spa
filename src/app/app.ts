import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';

export interface Polygon {
  id: string;
  points: string;
  baseColor: string;
  hoverColor: string;
  isCutout?: boolean;
}

@Component({
  imports: [RouterOutlet, RouterLinkWithHref],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Admin');
  readonly width = 1200;
  readonly height = 450;
  facets = signal<Polygon[]>([]);

  private readonly basePalette = ['#1e293b', '#334155', '#475569', '#64748b', '#273549'];
  private readonly hoverPalette = ['#ffffff', '#7bff00' ];
  
  links = [
          { title: 'Summary', link: '/summary' },
          { title: 'Technical Skills', link: '/tech-skills' },
          { title: 'Work Experience', link: '/experience'},
          { title: 'References', link: '/references' },
          { title: 'Contact', link: '/contact' },
        ];

  ngOnInit() {
    this.generateMesh(10, 4);
  }

  updateMesh(): void {
    this.generateMesh(10, 4);
  }

  generateMesh(cols: number, rows: number): void {
    const cellW = this.width / cols;
    const cellH = this.height / rows;
    const vertices: { x: number; y: number }[][] = [];

    for (let r = 0; r <= rows; r++) {
      const rowPoints: { x: number; y: number }[] = [];
      for (let c = 0; c <= cols; c++) {
        const isEdgeX = c === 0 || c === cols;
        const isEdgeY = r === 0 || r === rows;

        const jitterX = isEdgeX ? 0 : (Math.random() - 0.5) * (cellW * 0.65);
        const jitterY = isEdgeY ? 0 : (Math.random() - 0.5) * (cellH * 0.65);

        rowPoints.push({
          x: Math.round(c * cellW + jitterX),
          y: Math.round(r * cellH + jitterY)
        });
      }
      vertices.push(rowPoints);
    }

    const generated: Polygon[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const topLeft = vertices[r][c];
        const topRight = vertices[r][c + 1];
        const bottomLeft = vertices[r + 1][c];
        const bottomRight = vertices[r + 1][c + 1];

        const flipDiagonal = (r + c) % 2 === 0;
        const tri1 = flipDiagonal
          ? `${topLeft.x},${topLeft.y} ${topRight.x},${topRight.y} ${bottomLeft.x},${bottomLeft.y}`
          : `${topLeft.x},${topLeft.y} ${topRight.x},${topRight.y} ${bottomRight.x},${bottomRight.y}`;

        const tri2 = flipDiagonal
          ? `${topRight.x},${topRight.y} ${bottomRight.x},${bottomRight.y} ${bottomLeft.x},${bottomLeft.y}`
          : `${topLeft.x},${topLeft.y} ${bottomRight.x},${bottomRight.y} ${bottomLeft.x},${bottomLeft.y}`;

        generated.push(this.buildPolygon(`${r}-${c}-a`, tri1));
        generated.push(this.buildPolygon(`${r}-${c}-b`, tri2));
      }
    }

    this.facets.set(generated);
  }

  private buildPolygon(id: string, points: string): Polygon {
    const isCutout = Math.random() < 0.12;
    return {
      id,
      points,
      isCutout,
      baseColor: isCutout ? '#090d16' : this.pickRandom(this.basePalette),
      hoverColor: this.pickRandom(this.hoverPalette)
    };
  }

  private pickRandom(arr: string[]): string {
    return arr[Math.floor(Math.random() * arr.length)];
  }
}
