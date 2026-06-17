import * as THREE from "three";

export function createBookEntrance() {
  const group = new THREE.Group();
  group.name = "floating-book";

  const leftPage = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.06, 0.72),
    new THREE.MeshStandardMaterial({ color: 0xd8d1c4, roughness: 0.72 }),
  );
  leftPage.name = "book-left-page";
  leftPage.position.x = -0.56;

  const rightPage = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.06, 0.72),
    new THREE.MeshStandardMaterial({ color: 0xf1eadf, roughness: 0.72 }),
  );
  rightPage.name = "book-right-page";
  rightPage.position.x = 0.56;

  const spine = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.12, 0.78),
    new THREE.MeshStandardMaterial({ color: 0x181614, roughness: 0.9 }),
  );
  spine.name = "book-dark-spine";

  group.add(leftPage, rightPage, spine);
  group.rotation.x = -0.84;
  group.rotation.z = -0.08;

  return group;
}
