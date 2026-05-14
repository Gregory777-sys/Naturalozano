const botones = document.querySelectorAll('#miBoton');
const ventanas = document.querySelectorAll('.ventana-0, .ventana-1, .ventana-2, .ventana-3, .ventana-4, .ventana-5, .ventana-6, .ventana-7, .ventana-8, .ventana-9, .ventana-10, .ventana-11, .ventana-12, .ventana-13, .ventana-14, .ventana-15');
const botonesCerrar = document.querySelectorAll('.boton0, .boton1, .boton2, .boton3, .boton4, .boton5, .boton6, .boton7, .boton8, .boton9, .boton10, .boton11, .boton12, .boton13, .boton14, .boton15');
const botonCarrito = document.querySelector("#carritos");
const ventanaCarrito = document.querySelector("#ventana-carrito");
const cerrarCarrito = document.querySelector("#cerrar-carrito");
const agregadoCarrito = document.querySelectorAll("#agregado-carrito0, #agregado-carrito1, #agregado-carrito2, #agregado-carrito3, #agregado-carrito4, #agregado-carrito5, #agregado-carrito6, #agregado-carrito7, #agregado-carrito8, #agregado-carrito9, #agregado-carrito10, #agregado-carrito11, #agregado-carrito12, #agregado-carrito13, #agregado-carrito14, #agregado-carrito15");
const producto0 = document.querySelector("#producto0");
const producto1 = document.querySelector("#producto1");
const producto2 = document.querySelector("#producto2");
const producto3 = document.querySelector("#producto3");
const producto4 = document.querySelector("#producto4");
const producto5 = document.querySelector("#producto5");
const producto6 = document.querySelector("#producto6");
const producto7 = document.querySelector("#producto7");
const producto8 = document.querySelector("#producto8");
const producto9 = document.querySelector("#producto9");
const producto10 = document.querySelector("#producto10");
const producto11 = document.querySelector("#producto11");
const producto12 = document.querySelector("#producto12");
const producto13 = document.querySelector("#producto13");
const producto14 = document.querySelector("#producto14");
const producto15 = document.querySelector("#producto15");
const borrarTodo = document.querySelector("#borrar-todo");

botones.forEach((boton, indice) => {
  boton.addEventListener('click', () => {
    ventanas.forEach(ventana => ventana.style.display = 'none');
    ventanas[indice].style.display = 'flex';
  });
});

botonesCerrar.forEach((boton, indice) => {
  boton.addEventListener('click', () => {
    ventanas[indice].style.display = 'none';
  });
});

botonCarrito.addEventListener("click", () => {
     ventanaCarrito.style.display = "flex";
     
});

cerrarCarrito.addEventListener("click", () => {
     ventanaCarrito.style.display = "none";
});

agregadoCarrito.forEach((botones) => {
      botones.addEventListener("click", () => {
        
        const agregar = botones.value;
               
        switch (agregar) {
          case "agregar0":
             
          if (!document.querySelector("#unico0")) {
            const imagen0 = document.createElement("img");

            imagen0.src = "imagenes/macaPremium.jpg";
            imagen0.style.width = "150px";
            imagen0.id = "unico0";
            imagen0.style.height = "150px";
            imagen0.style.display = "flex";
            imagen0.style.flexDirection = "column";
            imagen0.style.margin = "10px";
        

            
            producto0.style.backgroundColor = "#00000024";
            producto0.style.margin = "10px";
            producto0.style.padding = "20px";
            producto0.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto0.style.borderRadius = "8px";
             
            producto0.appendChild(imagen0);

            const boton0 = document.createElement("button");

            boton0.innerHTML = "🗑️";
            boton0.style.padding = "10px 15px";
            boton0.style.border = "2px solid #fff";
            boton0.style.borderRadius = "8px";
            boton0.style.background = "#ff0000ff";
            boton0.style.color = "#fff";

            boton0.addEventListener("click", () => {
                 producto0.innerHTML = "";
                 precios.innerHTML = "";
            });

            producto0.appendChild(boton0);


            const nombre0 = document.createElement("p");

            nombre0.innerHTML = "Maca Premium";
            nombre0.style.color = "#fff";
            nombre0.style.marginRight = "390px";
            nombre0.style.marginTop = "1px";

            producto0.appendChild(nombre0);

            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            
          } else {
             alert("ya lo agregastes al carrito");
          }
            break;

            case "agregar1":

                if (!document.querySelector("#unico1")) {
            const imagen1 = document.createElement("img");

            imagen1.src = "imagenes/vitafer.png";
            imagen1.style.width = "150px";
            imagen1.id = "unico1";
            imagen1.style.height = "150px";
            imagen1.style.display = "flex";
            imagen1.style.flexDirection = "column";
            imagen1.style.margin = "10px";
         

            
            producto1.style.backgroundColor = "#00000024";
            producto1.style.margin = "10px";
            producto1.style.padding = "20px";
            producto1.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto1.style.borderRadius = "8px";
             
            producto1.appendChild(imagen1);

            const boton1 = document.createElement("button");

            boton1.innerHTML = "🗑️";
            boton1.style.padding = "10px 15px";
            boton1.style.border = "2px solid #fff";
            boton1.style.borderRadius = "8px";
            boton1.style.background = "#ff0000ff";
            boton1.style.color = "#fff";

            boton1.addEventListener("click", () => {
                 producto1.innerHTML = "";
                 precios.innerHTML = "";
            });

            producto1.appendChild(boton1);


            const nombre1 = document.createElement("p");

            nombre1.innerHTML = "Vitafer";
            nombre1.style.color = "#fff";
            nombre1.style.marginRight = "390px";
            nombre1.style.marginTop = "1px";

            producto1.appendChild(nombre1);

            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            resultadoPrecios += 35000;
            precios.innerHTML = ` $ ${resultadoPrecios}`;
            
          } else {
             alert("ya lo agregastes al carrito");
          }
            break;

            case "agregar2":
              
               if (!document.querySelector("#unico2")) {
            const imagen2 = document.createElement("img");

            imagen2.src = "imagenes/gafplus.jpeg";
            imagen2.style.width = "150px";
            imagen2.id = "unico2";
            imagen2.style.height = "150px";
            imagen2.style.display = "flex";
            imagen2.style.flexDirection = "column";
            imagen2.style.margin = "10px";
            
            imagen2.style.marginTop = "40px";

            
            producto2.style.backgroundColor = "#00000024";
            
            producto2.style.padding = "20px";
            producto2.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto2.style.borderRadius = "8px";
             
            producto2.appendChild(imagen2);

            const boton2 = document.createElement("button");

            boton2.innerHTML = "🗑️";
            boton2.style.padding = "10px 15px";
            boton2.style.border = "2px solid #fff";
            boton2.style.borderRadius = "8px";
            boton2.style.background = "#ff0000ff";
            boton2.style.color = "#fff";

            boton2.addEventListener("click", () => {
                 producto2.innerHTML = "";  
                 precios.innerHTML = "";
            });

            producto2.appendChild(boton2);


            const nombre2 = document.createElement("p");

            nombre2.innerHTML = "gaf-plus";
            nombre2.style.color = "#fff";
            nombre2.style.marginRight = "390px";
            nombre2.style.marginTop = "1px";

            producto2.appendChild(nombre2);

            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            
          } else {
             alert("ya lo agregastes al carrito");
          }
            break;

            case "agregar3":

                if (!document.querySelector("#unico3")) {
            const imagen3 = document.createElement("img");

            imagen3.src = "imagenes/vcol.png";
            imagen3.style.width = "150px";
            imagen3.id = "unico3";
            imagen3.style.height = "150px";
            imagen3.style.display = "flex";
            imagen3.style.flexDirection = "column";
            imagen3.style.margin = "10px";

            
            producto3.style.backgroundColor = "#00000024";
            producto3.style.margin = "10px";
            producto3.style.padding = "20px";
            producto3.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto3.style.borderRadius = "8px";
             
            producto3.appendChild(imagen3);

            const boton3 = document.createElement("button");

            boton3.innerHTML = "🗑️";
            boton3.style.padding = "10px 15px";
            boton3.style.border = "2px solid #fff";
            boton3.style.borderRadius = "8px";
            boton3.style.background = "#ff0000ff";
            boton3.style.color = "#fff";

            boton3.addEventListener("click", () => {
                 producto3.innerHTML = "";
                 precios.innerHTML = "";
            });

            producto3.appendChild(boton3);


            const nombre3 = document.createElement("p");

            nombre3.innerHTML = "Vcol";
            nombre3.style.color = "#fff";
            nombre3.style.marginRight = "390px";
            nombre3.style.marginTop = "1px";

            producto3.appendChild(nombre3);

            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            
            
          } else {
             alert("ya lo agregastes al carrito");
          }

            break;

            case "agregar4":
              
               if (!document.querySelector("#unico4")) {
            const imagen4 = document.createElement("img");

            imagen4.src = "imagenes/r13.jpeg";
            imagen4.style.width = "150px";
            imagen4.id = "unico4";
            imagen4.style.height = "150px";
            imagen4.style.display = "flex";
            imagen4.style.flexDirection = "column";
            imagen4.style.margin = "10px";
            
            producto4.style.backgroundColor = "#00000024";
            producto4.style.margin = "10px";
            producto4.style.padding = "20px";
            producto4.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto4.style.borderRadius = "8px";
             
            producto4.appendChild(imagen4);

            const boton4 = document.createElement("button");

            boton4.innerHTML = "🗑️";
            boton4.style.padding = "10px 15px";
            boton4.style.border = "2px solid #fff";
            boton4.style.borderRadius = "8px";
            boton4.style.background = "#ff0000ff";
            boton4.style.color = "#fff";

            boton4.addEventListener("click", () => {
                 producto4.innerHTML = ""; 
                 precios.innerHTML = "";
            });

            producto4.appendChild(boton4);


            const nombre4 = document.createElement("p");

            nombre4.innerHTML = "R-13";
            nombre4.style.color = "#fff";
            nombre4.style.marginRight = "390px";
            nombre4.style.marginTop = "1px";

            producto4.appendChild(nombre4);

            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            
          } else {
             alert("ya lo agregastes al carrito");
          }
            break;

            case "agregar5":

                if (!document.querySelector("#unico5")) {
            const imagen5 = document.createElement("img");

            imagen5.src = "imagenes/mero macho.webp";
            imagen5.style.width = "150px";
            imagen5.id = "unico5";
            imagen5.style.height = "150px";
            imagen5.style.display = "flex";
            imagen5.style.flexDirection = "column";
            imagen5.style.margin = "10px";

            
            producto5.style.backgroundColor = "#00000024";
            producto5.style.margin = "10px";
            producto5.style.padding = "20px";
            producto5.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto5.style.borderRadius = "8px";
             
            producto5.appendChild(imagen5);

            const boton5 = document.createElement("button");

            boton5.innerHTML = "🗑️";
            boton5.style.padding = "10px 15px";
            boton5.style.border = "2px solid #fff";
            boton5.style.borderRadius = "8px";
            boton5.style.background = "#ff0000ff";
            boton5.style.color = "#fff";

            boton5.addEventListener("click", () => {
                 producto5.innerHTML = "";
                 precios.innerHTML = "";
            });

            producto5.appendChild(boton5);


            const nombre5 = document.createElement("p");

            nombre5.innerHTML = "Mero Macho";
            nombre5.style.color = "#fff";
            nombre5.style.marginRight = "390px";
            nombre5.style.marginTop = "1px";

            producto5.appendChild(nombre5);

            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            
          } else {
             alert("ya lo agregastes al carrito");
          }
            break;

           case "agregar6":

            if (!document.querySelector("#unico6")) {
            const imagen6 = document.createElement("img");

            imagen6.src = "imagenes/nad.webp";
            imagen6.style.width = "150px";
            imagen6.id = "unico6";
            imagen6.style.height = "150px";
            imagen6.style.display = "flex";
            imagen6.style.flexDirection = "column";
            imagen6.style.margin = "10px";

            
            producto6.style.backgroundColor = "#00000024";
            producto6.style.margin = "10px";
            producto6.style.padding = "20px";
            producto6.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto6.style.borderRadius = "8px";
             
            producto6.appendChild(imagen6);
 
            const boton6 = document.createElement("button");

            boton6.innerHTML = "🗑️";
            boton6.style.padding = "10px 15px";
            boton6.style.border = "2px solid #fff";
            boton6.style.borderRadius = "8px";
            boton6.style.background = "#ff0000ff";
            boton6.style.color = "#fff";

            boton6.addEventListener("click", () => {
                 producto6.innerHTML = "";
                 precios.innerHTML = "";
            });

            producto6.appendChild(boton6);


            const nombre6 = document.createElement("p");

            nombre6.innerHTML = "Nad";
            nombre6.style.color = "#fff";
            nombre6.style.marginRight = "390px";
            nombre6.style.marginTop = "1px";

            producto6.appendChild(nombre6);

            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            resultadoPrecios += 35000;
            precios.innerHTML = ` $ ${resultadoPrecios}`;
            
          } else {
             alert("ya lo agregastes al carrito");
          }
          
          break;

           case "agregar7":

               if (!document.querySelector("#unico7")) {
            const imagen7 = document.createElement("img");

            imagen7.src = "imagenes/png.webp";
            imagen7.style.width = "150px";
            imagen7.id = "unico7";
            imagen7.style.height = "150px";
            imagen7.style.display = "flex";
            imagen7.style.flexDirection = "column";
            imagen7.style.margin = "10px";

            
            producto7.style.backgroundColor = "#00000024";
            producto7.style.margin = "10px";
            producto7.style.padding = "20px";
            producto7.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto7.style.borderRadius = "8px";
             
            producto7.appendChild(imagen7);
 
            const boton7 = document.createElement("button");

            boton7.innerHTML = "🗑️";
            boton7.style.padding = "10px 15px";
            boton7.style.border = "2px solid #fff";
            boton7.style.borderRadius = "8px";
            boton7.style.background = "#ff0000ff";
            boton7.style.color = "#fff";

            boton7.addEventListener("click", () => {
                 producto7.innerHTML = "";
                 precios.innerHTML = "";
            });

            producto7.appendChild(boton7);


            const nombre7 = document.createElement("p");

            nombre7.innerHTML = "whey pure";
            nombre7.style.color = "#fff";
            nombre7.style.marginRight = "390px";
            nombre7.style.marginTop = "1px";

            producto7.appendChild(nombre7);

            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            
          } else {
             alert("ya lo agregastes al carrito");
          }
            break;

           case "agregar8":
             
             if (!document.querySelector("#unico8")) {
            const imagen8 = document.createElement("img");

            imagen8.src = "imagenes/megaplx.webp";
            imagen8.style.width = "150px";
            imagen8.id = "unico8";
            imagen8.style.height = "150px";
            imagen8.style.display = "flex";
            imagen8.style.flexDirection = "column";
            imagen8.style.margin = "10px";

            
            producto8.style.backgroundColor = "#00000024";
            producto8.style.margin = "10px";
            producto8.style.padding = "20px";
            producto8.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto8.style.borderRadius = "8px";
             
            producto8.appendChild(imagen8);
 
            const boton8 = document.createElement("button");

            boton8.innerHTML = "🗑️";
            boton8.style.padding = "10px 15px";
            boton8.style.border = "2px solid #fff";
            boton8.style.borderRadius = "8px";
            boton8.style.background = "#ff0000ff";
            boton8.style.color = "#fff";

            boton8.addEventListener("click", () => {
                 producto8.innerHTML = "";
                 precios.innerHTML = "";
            });

            producto8.appendChild(boton8);


            const nombre8 = document.createElement("p");

            nombre8.innerHTML = "Megaplex";
            nombre8.style.color = "#fff";
            nombre8.style.marginRight = "390px";
            nombre8.style.marginTop = "1px";

            producto8.appendChild(nombre8);

            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            
          } else {
             alert("ya lo agregastes al carrito");
          }
            break;

          case "agregar9":

            if(!document.querySelector("#unico9")) {
            const imagen9 = document.createElement("img");

            imagen9.src = "imagenes/colageno en polvo.webp";
            imagen9.style.width = "150px";
            imagen9.id = "unico9";
            imagen9.style.height = "150px";
            imagen9.style.marginRight = "350px";
            imagen9.style.display = "flex";
            imagen9.style.margin = "10px";

            
            producto9.style.backgroundColor = "#00000024";
            producto9.style.padding = "20px";
            producto9.style.margin = "10px";
            producto9.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto9.style.borderRadius = "8px";
             
            producto9.appendChild(imagen9);
 
            const boton9 = document.createElement("button");

            boton9.innerHTML = "🗑️";
            boton9.style.padding = "10px 15px";
            boton9.style.border = "2px solid #fff";
            boton9.style.borderRadius = "8px";
            boton9.style.display = "flex";
          
            boton9.style.background = "#ff0000ff";
            boton9.style.color = "#fff";

            boton9.addEventListener("click", () => {
                 producto9.innerHTML = "";
            });

            producto9.appendChild(boton9);


            const nombre9 = document.createElement("p");

            nombre9.innerHTML = "Colageno";
            nombre9.style.fontSize = "20px";
            nombre9.style.color = "#fff";
            nombre9.style.marginRight = "390px";
            nombre9.style.marginTop = "1px";

            producto9.appendChild(nombre9);

            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            
          } else {
             alert("ya lo agregastes al carrito");
          }
        
            break;

            case "agregar10":

            if(!document.querySelector("#unico10")) {
            const imagen10 = document.createElement("img");

            imagen10.src = "imagenes/super magnesio.webp";
            imagen10.style.width = "150px";
            imagen10.id = "unico10";
            imagen10.style.height = "150px";
           
            imagen10.style.margin = "10px";
            imagen10.style.display = "flex";
            imagen10.style.marginLeft = "10px";

            
            producto10.style.backgroundColor = "#00000024";
            producto10.style.padding = "20px";
            producto10.style.margin = "10px";
            producto10.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto10.style.borderRadius = "8px";
             
            producto10.appendChild(imagen10);
 
            const boton10 = document.createElement("button");

            boton10.innerHTML = "🗑️";
            boton10.style.padding = "10px 15px";
            boton10.style.border = "2px solid #fff";
            boton10.style.borderRadius = "8px";
            boton10.style.marginRight = "350px";
            boton10.style.display = "flex";
          
            boton10.style.background = "#ff0000ff";
            boton10.style.color = "#fff";

            boton10.addEventListener("click", () => {
                 producto10.innerHTML = "";
                 producto10.style.padding = "0px";
            });

            producto10.appendChild(boton10);


            const nombre10 = document.createElement("p");

            nombre10.innerHTML = "Super Magnesio";
            nombre10.style.fontSize = "20px";
            nombre10.style.color = "#fff";
            nombre10.style.marginRight = "390px";
            nombre10.style.marginTop = "1px";

            producto10.appendChild(nombre10);

            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            
          } else {
             alert("ya lo agregastes al carrito");
          }
        
            break;

            case "agregar11":


             if(!document.querySelector("#unico11")) {
            const imagen11 = document.createElement("img");

            imagen11.src = "imagenes/saw palmeto.png";
            imagen11.style.width = "150px";
            imagen11.id = "unico11";
            imagen11.style.height = "150px";
            imagen11.style.marginRight = "350px";
            imagen11.style.margin = "10px";
            imagen11.style.display = "flex";
            imagen11.style.marginLeft = "10px";

            
            producto11.style.backgroundColor = "#00000024";
            producto11.style.padding = "20px";
            producto11.style.margin = "10px";
            producto11.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto11.style.borderRadius = "8px";
             
            producto11.appendChild(imagen11);
 
            const boton11 = document.createElement("button");

            boton11.innerHTML = "🗑️";
            boton11.style.padding = "10px 15px";
            boton11.style.border = "2px solid #fff";
            boton11.style.borderRadius = "8px";
            boton11.style.display = "flex";
            
            boton11.style.background = "#ff0000ff";
            boton11.style.color = "#fff";

            boton11.addEventListener("click", () => {
                 producto11.innerHTML = "";
                 producto11.style.padding = "0px";
            });

            producto11.appendChild(boton11);


            const nombre11 = document.createElement("p");

            nombre11.innerHTML = "saw palmetto";
            nombre11.style.fontSize = "30px";
            nombre11.style.color = "#fff";
            nombre11.style.marginRight = "390px";
            nombre11.style.marginTop = "1px";

            producto11.appendChild(nombre11);

            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            
          } else {
             alert("ya lo agregastes al carrito");
          }
        
            break;

            case "agregar12":

              if(!document.querySelector("#unico12")) {
            const imagen12 = document.createElement("img");
            
            imagen12.src = "imagenes/VITACEREBRINA-1.jpg";

            imagen12.style.width = "150px";
            imagen12.id = "unico12";
            imagen12.style.height = "150px";
            imagen12.style.marginRight = "350px";
            imagen12.style.margin = "10px";
            imagen12.style.display = "flex";
            imagen12.style.marginLeft = "10px";
            producto12.style.backgroundColor = "#00000024";
            producto12.style.padding = "20px";
            producto12.style.margin = "10px";
            producto12.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto12.style.borderRadius = "8px";
              
              producto12.appendChild(imagen12);

            const boton12 = document.createElement("button");
            
            boton12.innerHTML = "🗑️";
            boton12.style.padding = "10px 15px";
            boton12.style.border = "2px solid #fff";
            boton12.style.borderRadius = "8px";
            boton12.style.display = "flex";
            boton12.style.background = "#ff0000ff";
            boton12.style.color = "#fff";
            
            boton12.addEventListener("click", () => {
                 producto12.innerHTML = "";
                 producto12.style.padding = "0px";
            })
            producto12.appendChild(boton12)
            const nombre12 = document.createElement("p")
            nombre12.innerHTML = "Vitacerebrina"
            nombre12.style.fontSize = "30px"
            nombre12.style.color = "#fff"
            nombre12.style.marginRight = "390px"
            nombre12.style.marginTop = "1px"
            producto12.appendChild(nombre12)
            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex";
            } else {
              alert("ya lo agregastes al carrito");
            }
            break;

            case "agregar13":
               if (!document.querySelector("#unico13")) {

                const imagen13 = document.createElement("img");

           imagen13.src = "imagenes/fibra verde.png";

            imagen13.style.width = "150px";
            imagen13.id = "unico13";
            imagen13.style.height = "150px";
            imagen13.style.marginRight = "350px";
            imagen13.style.margin = "10px";
            imagen13.style.display = "flex";
            imagen13.style.marginLeft = "10px";
            producto13.style.backgroundColor = "#00000024";
            producto13.style.padding = "20px";
            producto13.style.margin = "10px";
            producto13.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto13.style.borderRadius = "8px";
              
              producto13.appendChild(imagen13);

            const boton13 = document.createElement("button");
            
            boton13.innerHTML = "🗑️"
            boton13.style.padding = "10px 15px"
            boton13.style.border = "2px solid #fff"
            boton13.style.borderRadius = "8px"
            boton13.style.display = "flex"
            boton13.style.background = "#ff0000ff"
            boton13.style.color = "#fff"
            
            boton13.addEventListener("click", () => {
                 producto13.innerHTML = "";
                 producto13.style.padding = "0px";
            })
            producto13.appendChild(boton13);
            const nombre13 = document.createElement("p")
            nombre13.innerHTML = "Fibra";
            nombre13.style.fontSize = "30px"
            nombre13.style.color = "#fff"
            nombre13.style.marginRight = "390px"
            nombre13.style.marginTop = "1px"
            producto13.appendChild(nombre13);
            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex"

               } else {
                 alert("ya lo agregastes al carrito");
               }
              
            break;

            
            case "agregar14":
               if (!document.querySelector("#unico14")) {

                const imagen14 = document.createElement("img");

           imagen14.src = "imagenes/Mega gainer.webp";

            imagen14.style.width = "150px";
            imagen14.id = "unico14";
            imagen14.style.height = "150px";
            imagen14.style.marginRight = "350px";
            imagen14.style.margin = "10px";
            imagen14.style.display = "flex";
            imagen14.style.marginLeft = "10px";
            producto14.style.backgroundColor = "#00000024";
            producto14.style.padding = "20px";
            producto14.style.margin = "10px";
            producto14.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto14.style.borderRadius = "8px";
              
              producto14.appendChild(imagen14);

            const boton14 = document.createElement("button");
            
            boton14.innerHTML = "🗑️"
            boton14.style.padding = "10px 15px"
            boton14.style.border = "2px solid #fff"
            boton14.style.borderRadius = "8px"
            boton14.style.display = "flex"
            boton14.style.background = "#ff0000ff"
            boton14.style.color = "#fff"
            
            boton14.addEventListener("click", () => {
                 producto14.innerHTML = "";
                 producto14.style.padding = "0px";
            })
            producto14.appendChild(boton14);
            const nombre14 = document.createElement("p")
            nombre14.innerHTML = "Mega Gainer";
            nombre14.style.fontSize = "30px"
            nombre14.style.color = "#fff"
            nombre14.style.marginRight = "390px"
            nombre14.style.marginTop = "1px"
            producto14.appendChild(nombre14);
            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex"

               } else {
                 alert("ya lo agregastes al carrito");
               }
                

            break;

             case "agregar15":
               if (!document.querySelector("#unico15")) {

                const imagen15 = document.createElement("img");

           imagen15.src = "imagenes/creatina gold 649.png";

            imagen15.style.width = "150px";
            imagen15.id = "unico15";
            imagen15.style.height = "150px";
            imagen15.style.marginRight = "350px";
            imagen15.style.margin = "10px";
            imagen15.style.display = "flex";
            imagen15.style.marginLeft = "10px";
            producto15.style.backgroundColor = "#00000024";
            producto15.style.padding = "20px";
            producto15.style.margin = "10px";
            producto15.style.boxShadow = "10px 10px 10px rgba(0, 0, 0, 0.5)";
            producto15.style.borderRadius = "8px";
              
              producto15.appendChild(imagen15);

            const boton15 = document.createElement("button");
            
            boton15.innerHTML = "🗑️"
            boton15.style.padding = "10px 15px"
            boton15.style.border = "2px solid #fff"
            boton15.style.borderRadius = "8px"
            boton15.style.display = "flex"
          
            boton15.style.background = "#ff0000ff"
            boton15.style.color = "#fff"
            
            boton15.addEventListener("click", () => {
                 producto15.innerHTML = "";
                 producto15.style.padding = "0px";
            })
            producto15.appendChild(boton15);
            const nombre15 = document.createElement("p")
            nombre15.innerHTML = "Creatina Gold 649";
            nombre15.style.fontSize = "30px"
            nombre15.style.color = "#fff"
            nombre15.style.marginRight = "390px"
            nombre15.style.marginTop = "1px"
            producto15.appendChild(nombre15);
            ventanas.forEach(ventana => ventana.style.display = "none");
            ventanaCarrito.style.display = "flex"

               } else {
                 alert("ya lo agregastes al carrito");
               }
                

            break;
            default:
            break;
        }
    });
});


const datosProductos = {
   item: producto0,
   item1: producto1,
   item2: producto2,
   item3: producto3,
   item4: producto4,
   item5: producto5,
   item6: producto6,
   item7: producto7,
   item8: producto8,
   item9: producto9,
   item10: producto10,
   item11: producto11,
   item12: producto12,
   item13: producto13,
   item14: producto14,
   item15: producto15
}

const misProductos = ({item, item1, item2, item3, item4, item5, item6, item7, item8, item9, item10, item11, item12, item13, item14, item15}) => {
      item.innerHTML = "";
      item1.innerHTML = "";
      item2.innerHTML = "";
      item3.innerHTML = "";
      item4.innerHTML = "";
      item5.innerHTML = "";
      item6.innerHTML = "";
      item7.innerHTML = "";
      item8.innerHTML = "";
      item9.innerHTML = "";
      item10.innerHTML = "";
      item11.innerHTML = "";      
      item12.innerHTML = "";
      item13.innerHTML = "";
      item14.innerHTML = "";
      item15.innerHTML = "";

      item.style.padding = "0px";
      item1.style.padding = "0px";
      item2.style.padding = "0px";
      item3.style.padding = "0px";
      item4.style.padding = "0px";
      item5.style.padding = "0px";
      item6.style.padding = "0px";
      item7.style.padding = "0px";
      item8.style.padding = "0px";
      item9.style.padding = "0px";
      item10.style.padding = "0px";
      item11.style.padding = "0px";      
      item12.style.padding = "0px";
      item13.style.padding = "0px";
      item14.style.padding = "0px";
      item15.style.padding = "0px";
      
}

borrarTodo.addEventListener("click", () => misProductos(datosProductos));
