import * as THREE from "../js/three.module.js";
export default function casi(x,y,z)
{
// Espacio para colocar los objetos
///piso
var geometry1 = new THREE.BoxGeometry(4,0.15,4);
      var material1 = new THREE.MeshBasicMaterial({
        color:0xBF7304,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh1 = new THREE.Mesh(geometry1,material1);
      //scene.add(mesh1);

      mesh1.position.set(0,0,0);

///techo
var geometry2 = new THREE.BoxGeometry(4,0.15,4);
      var material2 = new THREE.MeshBasicMaterial({
        color:0xBF7304,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2,material2);
      //scene.add(mesh2);

      mesh2.position.set(0,2.5,0);
      mesh2.rotation.set(0,0,0);

var geometry3 = new THREE.BoxGeometry(3,0.35,3.5);
var material3 = new THREE.MeshBasicMaterial({
color:0xBF7304, side:THREE.DoubleSide});

var mesh3 = new THREE.Mesh(geometry3,material3);
//scene.add(mesh3)

mesh3.position.set(0,2.65,0);
mesh3.rotation.set(0,0,0);


var geometry4 = new THREE.BoxGeometry(3,0.2,3.5);
var material4 = new THREE.MeshBasicMaterial({
color:0x000000, side:THREE.DoubleSide});

var mesh4 = new THREE.Mesh(geometry4,material4);
//scene.add(mesh4)

mesh4.position.set(0,2.45,0);
mesh4.rotation.set(0,0,0);

var geometry5 = new THREE.BoxGeometry(2,0.2,3.5);
      var material5 = new THREE.MeshBasicMaterial({
        color:0xBF7304,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh5 = new THREE.Mesh(geometry5,material5);
      //scene.add(mesh5);

      mesh5.position.set(0,2.92,0);

var geometry6 = new THREE.BoxGeometry(2,0.01,3.5);
      var material6 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh6 = new THREE.Mesh(geometry6,material6);
      //scene.add(mesh6);

      mesh6.position.set(0,3.02,0);      

var geometry7 = new THREE.BoxGeometry(3,0.01,3.5);
var material7 = new THREE.MeshBasicMaterial({
color:0xFFFFFF, side:THREE.DoubleSide});

var mesh7 = new THREE.Mesh(geometry7,material7);
//scene.add(mesh7)

mesh7.position.set(0,2.83,0);
mesh7.rotation.set(0,0,0); 

var geometry8 = new THREE.BoxGeometry(4,0.01,4);
      var material8 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh8 = new THREE.Mesh(geometry8,material8);
      //scene.add(mesh8);

      mesh8.position.set(0,2.6,0);
      mesh8.rotation.set(0,0,0);

////////Paredes
var geometry9 = new THREE.BoxGeometry(4,0.15,2.5);
      var material9 = new THREE.MeshBasicMaterial({
        color:0xBF7304,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh9 = new THREE.Mesh(geometry9,material9);
      //scene.add(mesh9);

      mesh9.position.set(0,1.25,-1.95);
      mesh9.rotation.set(1.57,0,0);

var geometry10 = new THREE.BoxGeometry(4,0.15,2.5);
      var material10 = new THREE.MeshBasicMaterial({
        color:0xBF7304,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh10 = new THREE.Mesh(geometry10,material10);
      //scene.add(mesh10);

      mesh10.position.set(-1.99,1.25,0);
      mesh10.rotation.set(1.57,0,1.57);
      
var geometry11 = new THREE.BoxGeometry(4,0.15,2.5);
      var material11 = new THREE.MeshBasicMaterial({
        color:0xBF7304,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh11 = new THREE.Mesh(geometry11,material11);
      //scene.add(mesh11);

      mesh11.position.set(1.99,1.25,0);
      mesh11.rotation.set(1.57,0,1.57);   
     
 //Alfombra
 
 var geometry30 = new THREE.CircleGeometry(0.6,16);
      var material30 = new THREE.MeshBasicMaterial({
        color:0xFF4500,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh30 = new THREE.Mesh(geometry30,material30);
      //scene.add(mesh30);

      mesh30.position.set(-1.25,0.079,-0.9);
      mesh30.rotation.set(1.57,0,1.57);

var geometry31 = new THREE.RingGeometry(0.35,0.50,16);
      var material31 = new THREE.MeshBasicMaterial({
        color:0x00A60B,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh31 = new THREE.Mesh(geometry31,material31);
      //scene.add(mesh31);

      mesh31.position.set(-1.25,0.08,-0.9);
      mesh31.rotation.set(1.57,0,1.57);  
      
/////Mesa      
var geometry12 = new THREE.BoxGeometry(1,0.1,2.5);
      var material12 = new THREE.MeshBasicMaterial({
        color:0x704711,side:THREE.DoubleSide,//wireframe: true
      })
      var mesh12 = new THREE.Mesh(geometry12,material12);
      //scene.add(mesh12);

      mesh12.position.set(0,0.25,0);
      mesh12.rotation.set(0,0,0);

var geometry13 = new THREE.BoxGeometry(0.1,0.15,0.1);
      var material13 = new THREE.MeshBasicMaterial({
        color:0x704711,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh13 = new THREE.Mesh(geometry13,material13);
      //scene.add(mesh13);

      mesh13.position.set(-0.30,0.15,-1);
      mesh13.rotation.set(0,0,0);      

var geometry14 = new THREE.BoxGeometry(0.1,0.15,0.1);
      var material14 = new THREE.MeshBasicMaterial({
        color:0x704711,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh14 = new THREE.Mesh(geometry14,material14);
      //scene.add(mesh14);

      mesh14.position.set(0.30,0.15,-1);
      mesh14.rotation.set(0,0,0); 

var geometry15 = new THREE.BoxGeometry(0.1,0.15,0.1);
      var material15 = new THREE.MeshBasicMaterial({
        color:0x704711,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh15 = new THREE.Mesh(geometry15,material15);
      //scene.add(mesh15);

      mesh15.position.set(-0.30,0.15,1);
      mesh15.rotation.set(0,0,0);      

var geometry16 = new THREE.BoxGeometry(0.1,0.15,0.1);
      var material16 = new THREE.MeshBasicMaterial({
        color:0x704711,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh16 = new THREE.Mesh(geometry16,material16);
      //scene.add(mesh16);

      mesh16.position.set(0.30,0.15,1);
      mesh16.rotation.set(0,0,0);
      
////platos
//1
var geometry17 = new THREE.CylinderGeometry(4,2,0.2,15);
      var material17 = new THREE.MeshBasicMaterial({
        color:0x8BD904,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh17 = new THREE.Mesh(geometry17,material17);
      //scene.add(mesh17);

      mesh17.position.set(0,0.310,0);
      mesh17.scale.set(0.05,0.05,0.05);

      var geometry18 = new THREE.CylinderGeometry(3,2,0.2,10);
      var material18 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh18 = new THREE.Mesh(geometry18,material18);
      //scene.add(mesh18);
      mesh18.position.set(0,0.305,0);
      mesh18.scale.set(0.05,0.05,0.05);
//2
var geometry19 = new THREE.CylinderGeometry(4,2,0.2,15);
      var material19 = new THREE.MeshBasicMaterial({
        color:0x8BD904,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh19 = new THREE.Mesh(geometry19,material19);
      //scene.add(mesh19);

      mesh19.position.set(-0.25,0.310,-0.75);
      mesh19.scale.set(0.05,0.05,0.05);

      var geometry20 = new THREE.CylinderGeometry(3,2,0.2,10);
      var material20 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh20 = new THREE.Mesh(geometry20,material20);
      //scene.add(mesh20);
      mesh20.position.set(-0.25,0.305,-0.75);
      mesh20.scale.set(0.05,0.05,0.05);
//3
var geometry21 = new THREE.CylinderGeometry(4,2,0.2,15);
      var material21 = new THREE.MeshBasicMaterial({
        color:0x8BD904,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh21 = new THREE.Mesh(geometry21,material21);
      //scene.add(mesh21);

      mesh21.position.set(0.25,0.310,-0.75);
      mesh21.scale.set(0.05,0.05,0.05);

      var geometry22 = new THREE.CylinderGeometry(3,2,0.2,10);
      var material22 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh22 = new THREE.Mesh(geometry22,material22);
      //scene.add(mesh22);
      mesh22.position.set(0.25,0.305,-0.75);
      mesh22.scale.set(0.05,0.05,0.05);
//4
var geometry23 = new THREE.CylinderGeometry(4,2,0.2,15);
      var material23 = new THREE.MeshBasicMaterial({
        color:0x8BD904,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh23 = new THREE.Mesh(geometry23,material23);
      //scene.add(mesh23);

      mesh23.position.set(0.25,0.310,0.75);
      mesh23.scale.set(0.05,0.05,0.05);

      var geometry24 = new THREE.CylinderGeometry(3,2,0.2,10);
      var material24 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh24 = new THREE.Mesh(geometry24,material24);
      //scene.add(mesh24);
      mesh24.position.set(0.25,0.305,0.75);
      mesh24.scale.set(0.05,0.05,0.05);
//5 
var geometry25 = new THREE.CylinderGeometry(4,2,0.2,15);
      var material25 = new THREE.MeshBasicMaterial({
        color:0x8BD904,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh25 = new THREE.Mesh(geometry25,material25);
      //scene.add(mesh25);

      mesh25.position.set(-0.25,0.310,0.75);
      mesh25.scale.set(0.05,0.05,0.05);

      var geometry26 = new THREE.CylinderGeometry(3,2,0.2,10);
      var material26 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh26 = new THREE.Mesh(geometry26,material26);
      //scene.add(mesh26);
      mesh26.position.set(-0.25,0.305,0.75);
      mesh26.scale.set(0.05,0.05,0.05);
      
/////ventanas
var geometry27 = new THREE.BoxGeometry(4,0.5,2.5);
      var material27 = new THREE.MeshBasicMaterial({
        color:0x51D5F0,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh27 = new THREE.Mesh(geometry27,material27);
      //scene.add(mesh27);

      mesh27.position.set(0,1.25,-1.95);
      mesh27.rotation.set(1.57,0,0);
      mesh27.scale.set(0.33,0.75,0.33);

var geometry28 = new THREE.BoxGeometry(4,0.5,2.5);
      var material28 = new THREE.MeshBasicMaterial({
        color:0x51D5F0,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh28 = new THREE.Mesh(geometry28,material28);
      //scene.add(mesh28);

      mesh28.position.set(-1.99,1.25,0);
      mesh28.rotation.set(1.57,0,1.57);
      mesh28.scale.set(0.33,0.75,0.33);
      
var geometry29 = new THREE.BoxGeometry(4,0.5,2.5);
      var material29 = new THREE.MeshBasicMaterial({
        color:0x51D5F0,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh29 = new THREE.Mesh(geometry29,material29);
      //scene.add(mesh29);

      mesh29.position.set(1.99,1.25,0);
      mesh29.rotation.set(1.57,0,1.57);
      mesh29.scale.set(0.33,0.75,0.33);
const casi = new THREE.Group();
      casi.add(mesh1,mesh2,mesh3,mesh4,mesh5,mesh6,mesh7,mesh8,mesh9,mesh10,mesh11,mesh12,mesh13,mesh14,mesh15,mesh16,mesh17,mesh18,mesh19,mesh20,mesh21,mesh22,mesh23,mesh24,mesh25,mesh26,mesh27,mesh28,mesh29,mesh30,mesh31);
      casi.position.set(x,y,z);
      casi.scale.set(0.5,0.5,0.5);

      return casi;
    }