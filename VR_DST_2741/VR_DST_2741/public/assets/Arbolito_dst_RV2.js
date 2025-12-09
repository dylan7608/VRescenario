import * as THREE from "../js/three.module.js";
export default function arc(x,y,z)
{

var geometry1 = new THREE.ConeGeometry(4,4,8,8);
      var material1 = new THREE.MeshBasicMaterial({
        color:0x41ED21,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh1 = new THREE.Mesh(geometry1,material1);
      //scene.add(mesh1);

      mesh1.position.set(0,10,0);

var geometry3 = new THREE.ConeGeometry(4,4,8,8);
      var material3 = new THREE.MeshBasicMaterial({
        color:0x41ED21,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh3 = new THREE.Mesh(geometry3,material3);
      //scene.add(mesh3);

      mesh3.position.set(0,8,0);
      
var geometry4 = new THREE.ConeGeometry(4,4,8,8);
      var material4 = new THREE.MeshBasicMaterial({
        color:0x41ED21,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh4 = new THREE.Mesh(geometry4,material4);
      //scene.add(mesh4);

      mesh4.position.set(0,6,0);

var geometry5 = new THREE.CylinderGeometry(1,1.5,4,10);
      var material5 = new THREE.MeshBasicMaterial({
        color:0xAB381F,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh5 = new THREE.Mesh(geometry5,material5);
      //scene.add(mesh5);
      mesh5.position.set(0,2,0);

const arc = new THREE.Group();
      arc.add(mesh1,mesh3,mesh4,mesh5);
      arc.position.set(x,y,z);
      arc.scale.set(0.5,0.5,0.5);

      return arc;
    }

