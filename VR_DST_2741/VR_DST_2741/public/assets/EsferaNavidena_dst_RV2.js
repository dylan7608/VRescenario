import * as THREE from "../js/three.module.js";
export default function esf(x,y,z)
{

////Esfera navideña
////////cuerpo/////

var geometry1 = new THREE.SphereGeometry(2);
var textura1=new THREE.TextureLoader().load('assets/Esf.jpg');
      var material1 = new THREE.MeshLambertMaterial({map:textura1})
      var mesh1 = new THREE.Mesh(geometry1,material1);
      //scene.add(mesh1);

      mesh1.position.set(0,2.9,0);

////Seguro de la esfera

var geometry2 = new THREE.CylinderGeometry(1,1,0.5,10);
      var material2 = new THREE.MeshBasicMaterial({
        color:0xEBB10E,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2,material2);
      //scene.add(mesh2);
      mesh2.position.set(0,4.9,0);

      var geometry3 = new THREE.TorusGeometry(0.5,0.1,5,8);
      var material3 = new THREE.MeshBasicMaterial({
        color:0xEBB10E,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh3 = new THREE.Mesh(geometry3,material3);
      //scene.add(mesh3);

      mesh3.position.set(0,5.5,0);
      mesh3.rotation.set(0,0,0);

      const esf = new THREE.Group();
      esf.add(mesh1,mesh2,mesh3);
      esf.position.set(x,y,z);
      esf.scale.set(0.5,0.5,0.5);

      return esf;
    }
