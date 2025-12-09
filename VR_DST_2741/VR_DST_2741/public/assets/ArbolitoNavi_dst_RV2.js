import * as THREE from "../js/three.module.js";
export default function fel(x,y,z)
{
var geometry1 = new THREE.ConeGeometry(3,4,8,8);
      var material1 = new THREE.MeshBasicMaterial({
        color:0x41ED21,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh1 = new THREE.Mesh(geometry1,material1);
      //scene.add(mesh1);

      mesh1.position.set(0,10,0);

var geometry2 = new THREE.ConeGeometry(3,4,8,8);
      var material2 = new THREE.MeshBasicMaterial({
        color:0x41ED21,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2,material2);
      //scene.add(mesh2);

      mesh2.position.set(0,8,0);
      
var geometry3 = new THREE.ConeGeometry(4,4,8,8);
      var material3 = new THREE.MeshBasicMaterial({
        color:0x41ED21,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh3 = new THREE.Mesh(geometry3,material3);
      //scene.add(mesh3);

      mesh3.position.set(0,6,0);

var geometry4 = new THREE.CylinderGeometry(1,1.5,4,10);
      var material4 = new THREE.MeshBasicMaterial({
        color:0xAB381F,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh4 = new THREE.Mesh(geometry4,material4);
      //scene.add(mesh4);
      mesh4.position.set(0,2,0);

 //Adornos
 var geometry5 = new THREE.TorusGeometry(3.2,0.3,8,8);
      var material5 = new THREE.MeshBasicMaterial({
        color:0xFF3300,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh5 = new THREE.Mesh(geometry5,material5);
      //scene.add(mesh5);

      mesh5.position.set(0,5,0);     
      mesh5.rotation.set(1.5,0,0);

  var geometry6 = new THREE.TorusGeometry(2.5,0.3,8,8);
      var material6 = new THREE.MeshBasicMaterial({
        color:0x096619,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh6 = new THREE.Mesh(geometry6,material6);
      //scene.add(mesh6);

      mesh6.position.set(0,7,0);     
      mesh6.rotation.set(1.5,0,0);
      
  var geometry7 = new THREE.TorusGeometry(2.2,0.3,8,8);
      var material7 = new THREE.MeshBasicMaterial({
        color:0xFFFFFF,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh7 = new THREE.Mesh(geometry7,material7);
      //scene.add(mesh7);

      mesh7.position.set(0,9,0);     
      mesh7.rotation.set(1.5,0,0);
      
  ///Estrella
   var geometry8 = new THREE.ConeGeometry(0.5,2,8,8);
      var material8 = new THREE.MeshBasicMaterial({
        color:0xFFF200,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh8 = new THREE.Mesh(geometry8,material8);
      //scene.add(mesh8);

      mesh8.position.set(0,11.5,0);  
      
         var geometry9 = new THREE.DodecahedronGeometry(0.25);
      var material9 = new THREE.MeshBasicMaterial({
        color:0xFFF200,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh9 = new THREE.Mesh(geometry9,material9);
      //scene.add(mesh9);

      mesh9.position.set(0,12.5,0);
///picos de estrella
       var geometry10 = new THREE.ConeGeometry(0.2,1,8,8);
      var material10 = new THREE.MeshBasicMaterial({
        color:0xFFF200,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh10 = new THREE.Mesh(geometry10,material10);
      //scene.add(mesh10);

      mesh10.position.set(0,13,0);

      var geometry11 = new THREE.ConeGeometry(0.2,1,8,8);
      var material11 = new THREE.MeshBasicMaterial({
        color:0xFFF200,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh11 = new THREE.Mesh(geometry11,material11);
      //scene.add(mesh11);

      mesh11.position.set(0.35,12,0);
      mesh11.rotation.set(0,0,10);

      var geometry12 = new THREE.ConeGeometry(0.2,1,8,8);
      var material12 = new THREE.MeshBasicMaterial({
        color:0xFFF200,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh12 = new THREE.Mesh(geometry12,material12);
      //scene.add(mesh12);

      mesh12.position.set(-0.35,12,0);
      mesh12.rotation.set(0,0,-10);

       var geometry13 = new THREE.ConeGeometry(0.2,1,8,8);
      var material13 = new THREE.MeshBasicMaterial({
        color:0xFFF200,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh13 = new THREE.Mesh(geometry13,material13);
      //scene.add(mesh13);

      mesh13.position.set(-0.35,12.5,0);
      mesh13.rotation.set(0,0,-5);

      var geometry14 = new THREE.ConeGeometry(0.2,1,8,8);
      var material14 = new THREE.MeshBasicMaterial({
        color:0xFFF200,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh14 = new THREE.Mesh(geometry14,material14);
      //scene.add(mesh14);

      mesh14.position.set(0.35,12.5,0);
      mesh14.rotation.set(0,0,5);

      /////alfombra

       var geometry15 = new THREE.CircleGeometry(0.6,16);
      var material15 = new THREE.MeshBasicMaterial({
        color:0xFF4500,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh15 = new THREE.Mesh(geometry15,material15);
      //scene.add(mesh15);

      mesh15.position.set(0,0.079,0);
      mesh15.rotation.set(1.57,0,1.57);
      mesh15.scale.set(6,6,6);

var geometry16 = new THREE.RingGeometry(0.35,0.50,16);
      var material16 = new THREE.MeshBasicMaterial({
        color:0x00A60B,side:THREE.DoubleSide//,wireframe: true
      })
      var mesh16 = new THREE.Mesh(geometry16,material16);
      //scene.add(mesh16);

      mesh16.position.set(0,0.08,0);
      mesh16.rotation.set(1.57,0,1.57);
      mesh16.scale.set(6,6,6);

      const fel = new THREE.Group();
      fel.add(mesh1,mesh2,mesh3,mesh4,mesh5,mesh6,mesh7,mesh8,mesh9,mesh10,mesh11,mesh12,mesh13,mesh14,mesh15,mesh16);
      fel.position.set(x,y,z);
      fel.scale.set(0.5,0.5,0.5);

      return fel;
    }