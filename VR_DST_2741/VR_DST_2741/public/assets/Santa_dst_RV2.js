import * as THREE from "../js/three.module.js";
export default function san(x,y,z)
{
////Muñeco de nieve
////////cuerpo/////

var geometry1 = new THREE.SphereGeometry(2);
      var material1 = new THREE.MeshBasicMaterial({
        color:0xFCC57C,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh1 = new THREE.Mesh(geometry1,material1);
      //scene.add(mesh1);

      mesh1.position.set(0,7,0);
      
var geometry2 = new THREE.DodecahedronGeometry(3,0);
      var material2 = new THREE.MeshBasicMaterial({
        color:0xFF1708,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2,material2);
      //scene.add(mesh2);

      mesh2.position.set(0,3,0);
//////sombrero
////////nariz

var geometry3 = new THREE.SphereGeometry(0.4);
      var material3 = new THREE.MeshBasicMaterial({
        color:0xFFB84F,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh3 = new THREE.Mesh(geometry3,material3);
      //scene.add(mesh3);

      mesh3.position.set(0,7.5,2);
      mesh3.rotation.set(1.57,0,0);

////////ojos 

var geometry4 = new THREE.TorusGeometry(0.5,0.15,5,5,Math.PI);
      var material4 = new THREE.MeshBasicMaterial({
        color:0x302E2C,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh4 = new THREE.Mesh(geometry4,material4);
      //scene.add(mesh4);

      mesh4.position.set(1,8,1.8);     

var geometry5 = new THREE.TorusGeometry(0.5,0.15,5,5,Math.PI);
      var material5 = new THREE.MeshBasicMaterial({
        color:0x302E2C,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh5 = new THREE.Mesh(geometry5,material5);
      //scene.add(mesh5);

      mesh5.position.set(-1,8,1.8); 
      
//////BOCA

var geometry6 = new THREE.TorusGeometry(0.5,0.15,5,5,Math.PI);
      var material6 = new THREE.MeshBasicMaterial({
        color:0x000000,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh6 = new THREE.Mesh(geometry6,material6);
      //scene.add(mesh6);

      mesh6.position.set(0,6.75,2.05);
      mesh6.rotation.set(0,0,3.14);

////Barba

var geometry7 = new THREE.TorusGeometry(2.2,0.2,5,8);
      var material7 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh7 = new THREE.Mesh(geometry7,material7);
      //scene.add(mesh7);

      mesh7.position.set(0,6.85,0);
      mesh7.rotation.set(1.57,0,0);

var geometry8 = new THREE.TorusGeometry(2,0.2,5,8);
      var material8 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh8 = new THREE.Mesh(geometry8,material8);
      //scene.add(mesh8);

      mesh8.position.set(0,6.7,0);
      mesh8.rotation.set(1.57,0,0);      

var geometry9 = new THREE.TorusGeometry(2,0.2,5,8);
      var material9 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh9 = new THREE.Mesh(geometry9,material9);
      //scene.add(mesh9);

      mesh9.position.set(0,6.7,0);
      mesh9.rotation.set(1.57,0,0); 

var geometry10 = new THREE.TorusGeometry(1.85,0.2,5,8);
      var material10 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh10 = new THREE.Mesh(geometry10,material10);
      //scene.add(mesh10);

      mesh10.position.set(0,6.1,0);
      mesh10.rotation.set(1.57,0,0);
      
var geometry11 = new THREE.TorusGeometry(1.95,0.2,5,8);
      var material11 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh11 = new THREE.Mesh(geometry11,material11);
      //scene.add(mesh11);

      mesh11.position.set(0,6.3,0);
      mesh11.rotation.set(1.57,0,0); 
      
var geometry12 = new THREE.TorusGeometry(1.95,0.2,5,8,Math.PI);
      var material12 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh12 = new THREE.Mesh(geometry12,material12);
      //scene.add(mesh12);

      mesh12.position.set(-0.1,6.3,0);
      mesh12.rotation.set(1.59,-0.2,1.57);  

var geometry13 = new THREE.TorusGeometry(1.95,0.2,5,8,Math.PI);
      var material13 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh13 = new THREE.Mesh(geometry13,material13);
      //scene.add(mesh13);

      mesh13.position.set(-0.1,6.3,0);
      mesh13.rotation.set(1.59,0.2,-1.57);            
      ////////cinturon
      var geometry14 = new THREE.TorusGeometry(3,0.5,5,8);
      var material14 = new THREE.MeshBasicMaterial({
        color:0x000000,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh14 = new THREE.Mesh(geometry14,material14);
      //scene.add(mesh14);

      mesh14.position.set(0,3,0);
      mesh14.rotation.set(1.57,0,0);
/////////cinturon seguro
      var geometry16 = new THREE.TorusGeometry(0.5,0.25,5,8);
      var material16 = new THREE.MeshBasicMaterial({
        color:0xEBD12A,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh16 = new THREE.Mesh(geometry16,material16);
      //scene.add(mesh16);

      mesh16.position.set(0,3,3.25);
      mesh16.rotation.set(0,0,3.14);

////////////bufanda

var geometry15 = new THREE.TorusGeometry(2,0.5,5,8);
      var material15 = new THREE.MeshBasicMaterial({
        color:0xF0F0F0,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh15 = new THREE.Mesh(geometry15,material15);
      //scene.add(mesh15);

      mesh15.position.set(0,5.5,0);
      mesh15.rotation.set(1.57,0,0);

/////Gorro de Navidad     

var geometry19 = new THREE.TorusGeometry(1.5,0.5,5,8);
      var material19 = new THREE.MeshBasicMaterial({
        color:0xF0F0F0,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh19 = new THREE.Mesh(geometry19,material19);
      //scene.add(mesh19);

      mesh19.position.set(0,8.75,0);
      mesh19.rotation.set(1.57,0,0);

 var geometry17 = new THREE.ConeGeometry(1.5,2,8,8);
      var material17 = new THREE.MeshBasicMaterial({
        color:0xFF1708,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh17 = new THREE.Mesh(geometry17,material17);
      //scene.add(mesh17);

      mesh17.position.set(0,10,0);
      mesh17.rotation.set(0,0,0);
      
  var geometry18 = new THREE.SphereGeometry(0.5);
      var material18 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh18 = new THREE.Mesh(geometry18,material18);
      //scene.add(mesh18);

      mesh18.position.set(0,11,0);
      mesh18.rotation.set(0,0,0);    

const san = new THREE.Group();
      san.add(mesh1,mesh2,mesh3,mesh4,mesh5,mesh6,mesh7,mesh8,mesh9,mesh10,mesh11,mesh12,mesh13,mesh14,mesh15,mesh16,mesh17,mesh18,mesh19);
      san.position.set(x,y,z);
      san.scale.set(0.5,0.5,0.5);

      return san;
    }