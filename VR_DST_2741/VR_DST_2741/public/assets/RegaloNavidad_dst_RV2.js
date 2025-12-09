import * as THREE from "../js/three.module.js";
export default function navi(x,y,z)
{
////regalo
////////caja///////

var geometry1 = new THREE.BoxGeometry(5,5,5);
      var material1 = new THREE.MeshBasicMaterial({
        color:0xFF9905,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh1 = new THREE.Mesh(geometry1,material1);
      //scene.add(mesh1);

      mesh1.position.set(0,5,0);

/////listones abajo////

var geometry2 = new THREE.BoxGeometry(0.5,0.5,6);
      var material2 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2,material2);
      //scene.add(mesh2);

      mesh2.position.set(0,2.25,0);

var geometry3 = new THREE.BoxGeometry(6,0.5,0.5);
      var material3 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh3 = new THREE.Mesh(geometry3,material3);
      //scene.add(mesh3);

      mesh3.position.set(0,2.25,0); 
      
/////listones arriba////

var geometry4 = new THREE.BoxGeometry(0.5,0.5,6);
      var material4 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh4 = new THREE.Mesh(geometry4,material4);
      //scene.add(mesh4);

      mesh4.position.set(0,7.75,0);

var geometry5 = new THREE.BoxGeometry(6,0.5,0.5);
      var material5 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh5 = new THREE.Mesh(geometry5,material5);
      //scene.add(mesh5);

      mesh5.position.set(0,7.75,0); 
/////listones frente y atras

var geometry6 = new THREE.BoxGeometry(0.5,6,0.5);
      var material6 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh6 = new THREE.Mesh(geometry6,material6);
      //scene.add(mesh6);

      mesh6.position.set(0,5,-2.75);

var geometry7 = new THREE.BoxGeometry(0.5,6,0.5);
      var material7 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh7 = new THREE.Mesh(geometry7,material7);
      //scene.add(mesh7);

      mesh7.position.set(0,5,2.75);
/////listones izquierda y derecha 

var geometry8 = new THREE.BoxGeometry(0.5,6,0.5);
      var material8 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh8 = new THREE.Mesh(geometry8,material8);
      //scene.add(mesh8);

      mesh8.position.set(-2.75,5,0);

var geometry9 = new THREE.BoxGeometry(0.5,6,0.5);
      var material9 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh9 = new THREE.Mesh(geometry9,material9);
      //scene.add(mesh9);

      mesh9.position.set(2.75,5,0);

/////Moño////

var geometry10 = new THREE.TorusGeometry(1,2,5,8);
      var material10 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh10 = new THREE.Mesh(geometry10,material10);
      //scene.add(mesh10);

      mesh10.position.set(0,8,0);
      mesh10.rotation.set(1.57,0,0);
      mesh10.scale.set(0.25, 0.25, 0.25);

////puntas del moño

var geometry11 = new THREE.ConeGeometry(0.5,2,8,8);
      var material11 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh11 = new THREE.Mesh(geometry11,material11);
      //scene.add(mesh11);

      mesh11.position.set(0,8.5,-1);
      mesh11.rotation.set(2.22,0,0);

var geometry12 = new THREE.ConeGeometry(0.5,2,8,8);
      var material12 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh12 = new THREE.Mesh(geometry12,material12);
      //scene.add(mesh12);

      mesh12.position.set(0,8.5,1);
      mesh12.rotation.set(-2.22,0,0);
/////moños izq y der
      var geometry13 = new THREE.ConeGeometry(0.5,2,8,8);
      var material13 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh13 = new THREE.Mesh(geometry13,material13);
      //scene.add(mesh13);

      mesh13.position.set(-1,8.5,0);
      mesh13.rotation.set(0,0,-2.22);

var geometry14 = new THREE.ConeGeometry(0.5,2,8,8);
      var material14 = new THREE.MeshBasicMaterial({
        color:0xFF2100,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh14 = new THREE.Mesh(geometry14,material14);
      //scene.add(mesh14);

      mesh14.position.set(1,8.5,0);
      mesh14.rotation.set(0,0,2.22);

const navi = new THREE.Group();
      navi.add(mesh1,mesh2,mesh3,mesh4,mesh5,mesh6,mesh7,mesh8,mesh9,mesh10,mesh11,mesh12,mesh13,mesh14);
      navi.position.set(x,y,z);
      navi.scale.set(0.5,0.5,0.5);

      return navi;
    }