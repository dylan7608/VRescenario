import * as THREE from "../js/three.module.js";
export default function reg(x,y,z)
{
////Muñeco de nieve
////////cuerpo/////

var geometry1 = new THREE.SphereGeometry(2);
      var material1 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh1 = new THREE.Mesh(geometry1,material1);
      //scene.add(mesh1);

      mesh1.position.set(0,7,0);

      
var geometry2 = new THREE.DodecahedronGeometry(3,0);
      var material2 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2,material2);
      //scene.add(mesh2);

      mesh2.position.set(0,3,0);
//////sombrero

var geometry3 = new THREE.CylinderGeometry(1.8,2,0.3,10);
      var material3 = new THREE.MeshBasicMaterial({
        color:0x080707,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh3 = new THREE.Mesh(geometry3,material3);
      //scene.add(mesh3);
      mesh3.position.set(0,8.5,0);

var geometry4 = new THREE.CylinderGeometry(1.5,1.5,0.7,10);
      var material4 = new THREE.MeshBasicMaterial({
        color:0x080707,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh4 = new THREE.Mesh(geometry4,material4);
      //scene.add(mesh4);
      mesh4.position.set(0,9,0);

var geometry5 = new THREE.CylinderGeometry(1.5,1.5,0.25,10);
      var material5 = new THREE.MeshBasicMaterial({
        color:0xE30B0B,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh5 = new THREE.Mesh(geometry5,material5);
      //scene.add(mesh5);
      mesh5.position.set(0,9.48,0);
      
var geometry6 = new THREE.CylinderGeometry(1.5,1.5,0.7,10);
      var material6 = new THREE.MeshBasicMaterial({
        color:0x080707,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh6 = new THREE.Mesh(geometry6,material6);
      //scene.add(mesh6);
      mesh6.position.set(0,9.98,0);       
////////nariz

var geometry7 = new THREE.ConeGeometry(0.5,2,8,8);
      var material7 = new THREE.MeshBasicMaterial({
        color:0xFC8200,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh7 = new THREE.Mesh(geometry7,material7);
      //scene.add(mesh7);

      mesh7.position.set(0,7,3);
      mesh7.rotation.set(1.57,0,0);

////////ojos piedrita

var geometry8 = new THREE.SphereGeometry(0.25);
      var material8 = new THREE.MeshBasicMaterial({
        color:0x302E2C,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh8 = new THREE.Mesh(geometry8,material8);
      //scene.add(mesh8);

      mesh8.position.set(1,8,1.8);

var geometry9 = new THREE.SphereGeometry(0.25);
      var material9 = new THREE.MeshBasicMaterial({
        color:0x302E2C,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh9 = new THREE.Mesh(geometry9,material9);
      //scene.add(mesh9);

      mesh9.position.set(-1,8,1.8);  
      
////////////bufanda

var geometry10 = new THREE.TorusGeometry(2,0.5,5,8);
      var material10 = new THREE.MeshBasicMaterial({
        color:0xE30B0B,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh10 = new THREE.Mesh(geometry10,material10);
      //scene.add(mesh10);

      mesh10.position.set(0,5.5,0);
      mesh10.rotation.set(1.57,0,0);

      //////piedritas de pansita

      var geometry11 = new THREE.SphereGeometry(0.25);
      var material11 = new THREE.MeshBasicMaterial({
        color:0x302E2C,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh11 = new THREE.Mesh(geometry11,material11);
      //scene.add(mesh11);

      mesh11.position.set(0,4,2.8);

      var geometry12 = new THREE.SphereGeometry(0.25);
      var material12 = new THREE.MeshBasicMaterial({
        color:0x302E2C,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh12 = new THREE.Mesh(geometry12,material12);
      //scene.add(mesh12);

      mesh12.position.set(0,3,2.8);

    var geometry13 = new THREE.SphereGeometry(0.25);
      var material13 = new THREE.MeshBasicMaterial({
        color:0x302E2C,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh13 = new THREE.Mesh(geometry13,material13);
      //scene.add(mesh13);

      mesh13.position.set(0,2,2.8);

      const reg = new THREE.Group();
      reg.add(mesh1,mesh2,mesh3,mesh4,mesh5,mesh6,mesh7,mesh8,mesh9,mesh10,mesh11,mesh12,mesh13);
      reg.position.set(x,y,z);
      reg.scale.set(0.5,0.5,0.5);

return reg;
    }