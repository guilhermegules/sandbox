import { Mesh } from "three";

export default class ElementHandler {
  constructor(geometry, material) {
    this.geometry = geometry;
    this.material = material;
    this.mesh = new Mesh(geometry, material);
  }

  getMesh() {
    return this.mesh;
  }

  setPosition(x = 0, y = 0, z = 0) {
    this.mesh.position.x = x;
    this.mesh.position.y = y;
    this.mesh.position.z = z;
  }

  setRotation(x = 0, y = 0, z = 0) {
    this.mesh.rotation.x = x;
    this.mesh.rotation.y = y;
    this.mesh.rotation.z = z;
  }

  incrementRotation(x = 0, y = 0, z = 0) {
    this.mesh.rotation.x += x;
    this.mesh.rotation.y += y;
    this.mesh.rotation.z += z;
  }
}
