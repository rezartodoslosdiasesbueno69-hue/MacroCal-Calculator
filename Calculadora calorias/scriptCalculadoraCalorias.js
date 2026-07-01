// =========================================================================
// 1. BASE DE DATOS DE ALIMENTOS RECOMENDADOS (10 POR OBJETIVO)
// =========================================================================
const alimentosPorObjetivo = {
    "perder-rapido": [ // Déficit Agresivo
        { nombre: "Pechuga de pavo", foto: "Imagenespavo.jpg", enlace: "" },
        { nombre: "Claras de huevo", foto: "imagenesclaras.jpg", enlace: ""  },
        { nombre: "Espinacas frescas", foto: "imagenesespinacas.jpg", enlace: ""  },
        { nombre: "Brócoli al vapor", foto: "imagenesbrocoli.jpg", enlace: ""  },
        { nombre: "Merluza al horno", foto: "imagenesmerluza.jpg", enlace: ""  },
        { nombre: "Queso fresco batido 0%", foto: "imagenesqueso0.jpg", enlace: ""  },
        { nombre: "Manzanas", foto: "imagenesmanzana.jpg", enlace: ""  },
        { nombre: "Champiñones", foto: "imageneschampis.jpg", enlace: ""  },
        { nombre: "Gelatina 0%", foto: "imagenesgelatina.jpg", enlace: ""  },
        { nombre: "Patata cocida", foto: "imagenespatata.jpg", enlace: ""  },
        { nombre: "Proteina en polvo", foto: "imagenesproteina.jpg", enlace: ""  }
    ],
    "perder-moderado": [ // Déficit Moderado
        { nombre: "Pechuga de pollo", foto: "imagenespollo.jpg", enlace: ""  },
        { nombre: "Salmón a la plancha", foto: "imagenessalmon.jpg", enlace: ""  },
        { nombre: "Arroz integral", foto: "imagenesarrozintegral.jpg", enlace: ""  },
        { nombre: "Copos de avena", foto: "imagenesavena.jpg", enlace: ""  },
        { nombre: "Huevos enteros", foto: "imageneshuevos.jpg", enlace: ""  },
        { nombre: "Aguacate", foto: "imagenesaguacate.jpg", enlace: ""  },
        { nombre: "Arándanos", foto: "imagenesarandanos.jpg", enlace: ""  },
        { nombre: "Espárragos trigueros", foto: "imagenesesparragos.jpg", enlace: ""  },
        { nombre: "Boniato cocido", foto: "imagenesboniato.jpg", enlace: ""  },
        { nombre: "Yogur griego natural", foto: "imagenesyogurgriego.jpg", enlace: ""  },
        { nombre: "Proteina en polvo", foto: "imagenesproteina.jpg", enlace: ""  }
    ],
    "mantener": [ // Mantener peso actual
        { nombre: "Carne picada de ternera magra", foto: "imagenesternera.jpg", enlace: ""  },
        { nombre: "Patata cocida", foto: "imagenespatata.jpg", enlace: ""  },
        { nombre: "Pasta integral", foto: "imagenespasta.jpg", enlace: ""  },
        { nombre: "Plátanos", foto: "imagenesplatano.jpg", enlace: ""  },
        { nombre: "Almendras al natural", foto: "imagenesalmendras.jpg", enlace: ""  },
        { nombre: "Atún en conserva", foto: "imagenesatun.jpg", enlace: ""  },
        { nombre: "Quinoa", foto: "imagenesquinoa.jpg", enlace: ""  },
        { nombre: "Aceite de oliva VE", foto: "imagenesaceite.jpg", enlace: ""  },
        { nombre: "Pan de centeno", foto: "imagenespancenteno.jpg", enlace: ""  },
        { nombre: "Zanahorias", foto: "imageneszanahoria.jpg", enlace: ""  },
        { nombre: "Proteina en polvo", foto: "imagenesproteina.jpg", enlace: ""  }
    ],
    "ganar-moderado": [ // Volumen Ligero
        { nombre: "Lomo de cerdo magro", foto: "imagenescerdo.jpg", enlace: ""  },
        { nombre: "Arroz blanco", foto: "imagenesarrozblanco.jpg" , enlace: "" },
        { nombre: "Crema de cacahuete natural", foto: "imagenescremacacahuete.jpg", enlace: ""  },
        { nombre: "Dátiles", foto: "imagenesdatiles.jpg", enlace: ""  },
        { nombre: "Legumbres", foto: "imageneslentejas.jpg", enlace: ""  },
        { nombre: "Tortitas de arroz", foto: "imagenestortitas.jpg", enlace: ""  },
        { nombre: "Queso cottage", foto: "imagenescottage.jpg", enlace: ""  },
        { nombre: "Leche entera", foto: "imagenesleche.jpg", enlace: ""  },
        { nombre: "Semillas de chía", foto: "imageneschia.jpg", enlace: ""  },
        { nombre: "Uvas pasas", foto: "imagenespasas.jpg", enlace: ""  },
        { nombre: "Proteina en polvo", foto: "imagenesproteina.jpg", enlace: ""  }
    ],
    "ganar-rapido": [ // Volumen
        { nombre: "Entrecot de ternera", foto: "imagenesentrecot.jpg", enlace: ""  },
        { nombre: "Pasta tradicional", foto: "imagenespastanormal.jpg", enlace: ""  },
        { nombre: "Granola con miel", foto: "imagenesgranola.jpg", enlace: ""  },
        { nombre: "Pan de molde blanco", foto: "imagenespanblanco.jpg", enlace: ""  },
        { nombre: "Coco rallado o aceite de coco", foto: "imagenesaceitecoco.jpg", enlace: ""  },
        { nombre: "Chocolate negro +85%", foto: "imageneschocolate.jpg", enlace: ""  },
        { nombre: "Zumo de naranja natural", foto: "imageneszumo.jpg", enlace: ""  },
        { nombre: "Salmón noruego", foto: "imagenessalmongraso.jpg", enlace: ""  },
        { nombre: "Leche entera", foto: "imagenesleche.jpg", enlace: ""  },
        { nombre: "Anacardos", foto: "imagenesanacardos.jpg", enlace: ""  },
        { nombre: "Proteina en polvo", foto: "imagenesproteina.jpg", enlace: ""  }
    ]
};

// =========================================================================
// 2. CAPTURA DEL EVENTO SUBMIT (ENVÍO DEL FORMULARIO)
// =========================================================================
document.getElementById('form-calorias').addEventListener('submit', function(e) {
    e.preventDefault();

    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const edad = parseInt(document.getElementById('edad').value);
    const sexo = document.getElementById('sexo').value;
    const actividad = document.getElementById('actividad').value;
    const objetivo = document.getElementById('objetivo').value;

    const tmbMedia = calcularMediaTMB(peso, altura, edad, sexo);
    const gastoTotal = aplicarActividad(tmbMedia, actividad);
    const caloriasObjetivoCentral = calcularCaloriasObjetivo(gastoTotal, objetivo);
    const macronutrientes = calcularMacronutrientesExactos(caloriasObjetivoCentral, objetivo, peso, sexo);

    mostrarInterfazResultados(caloriasObjetivoCentral, macronutrientes, objetivo);
});

// =========================================================================
// 3. LOGICA MATEMÁTICA Y BIOENERGÉTICA AVANZADA
// =========================================================================
function calcularMediaTMB(peso, altura, edad, sexo) {
    let tmbHarris = 0;
    let tmbOMS = 0;

    if (sexo === 'hombre') {
        tmbHarris = (13.397 * peso) + (4.799 * altura) - (5.677 * edad) + 88.362;
        if (edad >= 18 && edad < 30) {
            tmbOMS = (15.3 * peso) + 679;
        } else if (edad >= 30 && edad < 60) {
            tmbOMS = (11.6 * peso) + 879;
        } else {
            tmbOMS = (13.5 * peso) + 487;
        }
    } else {
        tmbHarris = (9.247 * peso) + (3.098 * altura) - (4.330 * edad) + 447.593;
        if (edad >= 18 && edad < 30) {
            tmbOMS = (14.7 * peso) + 496;
        } else if (edad >= 30 && edad < 60) {
            tmbOMS = (8.7 * peso) + 829;
        } else {
            tmbOMS = (10.5 * peso) + 596;
        }
    }
    return (tmbHarris + tmbOMS) / 2;
}

function aplicarActividad(tmb, actividad) {
    const factores = {
        sedentario: 1.2,
        ligero: 1.375,
        moderado: 1.55,
        activo: 1.725
    };
    return tmb * factores[actividad];
}

function calcularCaloriasObjetivo(caloriasBase, objetivo) {
    switch(objetivo) {
        case 'perder-rapido':    return caloriasBase - 496;
        case 'perder-moderado':  return caloriasBase - 278;
        case 'mantener':         return caloriasBase;
        case 'ganar-moderado':   return caloriasBase + 282;
        case 'ganar-rapido':     return caloriasBase + 492;
        default:                 return caloriasBase;
    }
}

function calcularMacronutrientesExactos(caloriasCentrales, objetivo, peso, sexo) {
    const factorProteina = (sexo === 'hombre') ? 2.0 : 1.8;
    const gramosProteina = Math.round(peso * factorProteina);
    const kcalProteina = gramosProteina * 4;

    let factorGrasa = 1.0;
    if (objetivo === 'perder-rapido') factorGrasa = 0.8;      
    if (objetivo === 'perder-moderado') factorGrasa = 0.9;    
    if (objetivo === 'ganar-moderado') factorGrasa = 1.1;     
    if (objetivo === 'ganar-rapido') factorGrasa = 1.2;       

    const gramosGrasa = Math.round(peso * factorGrasa);
    const kcalGrasa = gramosGrasa * 9;

    const kcalRestantes = caloriasCentrales - kcalProteina - kcalGrasa;
    let gramosCarbohidratos = Math.round(kcalRestantes / 4);

    if (gramosCarbohidratos < 0) gramosCarbohidratos = 0;

    return {
        proteinas: gramosProteina,
        grasas: gramosGrasa,
        carbohidratos: gramosCarbohidratos
    };
}

// =========================================================================
// 4. CONTROL DE PANTALLAS E INYECCIÓN DE LA SEGUNDA INTERFAZ
// =========================================================================
function mostrarInterfazResultados(caloriasCentrales, macros, objetivo) {
    document.getElementById('interfaz-formulario').classList.add('oculto');
    document.getElementById('interfaz-resultados').classList.remove('oculto');

    const rampaMinima = Math.round(caloriasCentrales - 50);
    const rampaMaxima = Math.round(caloriasCentrales + 50);

    document.getElementById('num-calorias').innerHTML = `${rampaMinima} - ${rampaMaxima} kcal`;

    document.getElementById('cnt-proteinas').textContent = `${macros.proteinas}g`;
    document.getElementById('cnt-grasas').textContent = `${macros.grasas}g`;
    document.getElementById('cnt-carbohidratos').textContent = `${macros.carbohidratos}g`;

    const listadoAlimentos = alimentosPorObjetivo[objetivo];
    const contenedorMenta = document.getElementById('recuadro-alimentos-menta');
    contenedorMenta.innerHTML = "";

    // Generamos en bucle las filas de alimentos con sus fotos y enlaces de afiliación dinámicos
    listadoAlimentos.forEach(alimento => {
        // Enlace de contingencia por si te dejas el string vacío ("") al configurarlo
        const enlaceCompra = alimento.enlace !== "" ? alimento.enlace : "https://www.amazon.es";

        const filaHTML = `
            <div class="fila-alimento">
                <span class="nombre-alimento">${alimento.nombre}</span>
                <div class="bloque-tienda">
                    <img src="${alimento.foto}" alt="${alimento.nombre}" class="foto-alimento">
                    <a href="${enlaceCompra}" target="_blank" rel="noopener noreferrer">
                        Ver producto
                    </a>
                </div>
            </div>
        `;
        contenedorMenta.innerHTML += filaHTML;
    });
}

document.getElementById('btn-volver').addEventListener('click', function() {
    document.getElementById('interfaz-resultados').classList.add('oculto');
    document.getElementById('interfaz-formulario').classList.remove('oculto');
});