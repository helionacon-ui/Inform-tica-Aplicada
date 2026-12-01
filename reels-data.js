/* Reels generados a partir del desarrollo teórico de cada tema. */
window.REELS = [
{
"id": "t1-1",
"tema": "T1",
"title": "Introducción a los sistemas informáticos en 30 s",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Introducción a los sistemas informáticos en 30 s",
"sub": "Objetivo: Explicar la evolución histórica, los niveles conceptuales de un ordenador, los tipos de sistemas informáticos…",
"d": 6,
"cap": "Objetivo: Explicar la evolución histórica, los niveles conceptuales de un ordenador, los tipos de sistemas informáticos (industriales incluidos), la…",
"say": "En un minuto, lo esencial de introducción a los sistemas informáticos. Objetivo: Explicar la evolución histórica, los niveles conceptuales de un ordenador, los tipos de sistemas informáticos (industriales incluidos), la arquitectura de von Neumann y la secuencia de funcionamiento de la CPU. Turing ayudó a descifrar Enigma."
},
{
"t": "mapa",
"head": "Introducción a los sistemas…",
"items": [
"Objetivo: Explicar la evolución histórica, los niveles conceptuales de un…",
"Historia: (pregunta de la lista): Babbage (máquina de diferencias 1830 y…",
"Turing ayudó a descifrar Enigma."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: objetivo: Explicar la evolución histórica, los niveles conceptuales de un ordenador, los tipos de sistemas informáticos (industriales incluidos), la arquitectura de von Neumann y la secuencia de funcionamiento de la CPU. La segunda: historia: (pregunta de la lista): Babbage (máquina de diferencias 1830 y máquina analítica: entrada por tarjetas, procesador, unidad de control, salida y memoria), Ada Lovelace (primer programa, números de Bernoulli), ENIAC en los 40 (recableado = programa), UNIVAC I (1951, primer comercial de von Neumann), el PC en los 80 y los sistemas operativos multitarea y multiusuario con interfaz gráfica. Y la tercera: turing ayudó a descifrar Enigma.",
"_head": "En pocas ideas",
"_items": [
"Objetivo: Explicar la evolución histórica, los niveles conceptuales de un ordenador, los tipos…",
"Historia: (pregunta de la lista): Babbage (máquina de diferencias 1830 y máquina analítica…",
"Turing ayudó a descifrar Enigma."
]
},
{
"t": "end",
"items": [
"Objetivo: Explicar la evolución histórica, los niveles conceptuales de un ordenador…",
"Historia: (pregunta de la lista): Babbage (máquina de diferencias 1830 y máquina…",
"Turing ayudó a descifrar Enigma."
],
"d": 7,
"say": "Repasemos. Turing ayudó a descifrar Enigma. Características: frecuencia de reloj (≈ velocidad), ancho de palabra (8-64 bits ≈ potencia), juego de instrucciones (CISC/RISC), mejoras (pipeline, superescalar). Con esto ya tienes lo importante de introducción a los sistemas informáticos."
}
]
},
{
"id": "t1-2",
"tema": "T1",
"title": "Hardware, software y el ciclo de ejecución",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Hardware, software y el ciclo de ejecución",
"sub": "Un computador es una máquina que ejecuta un programa (software) sobre unos circuitos (hardware).",
"d": 6,
"cap": "Un computador es una máquina que ejecuta un programa (software) sobre unos circuitos (hardware).",
"say": "Vamos con hardware, software y el ciclo de ejecución. Un computador es una máquina que ejecuta un programa (software) sobre unos circuitos (hardware). Los componentes de la arquitectura de von Neumann son: CPU (unidad de control + ALU + registros), memoria principal (guarda a la vez datos y programa), buses y dispositivos de entrada/salida."
},
{
"t": "img",
"src": "reels-img/t1-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "La unidad de control capta cada instrucción de la memoria, la decodifica y ordena a la ALU que la ejecute con los datos de los registros.",
"say": "Mira esta figura del tema. La unidad de control capta cada instrucción de la memoria, la decodifica y ordena a la ALU que la ejecute con los datos de los registros."
},
{
"t": "mapa",
"head": "Hardware, software y el ciclo…",
"items": [
"Un computador es una máquina que ejecuta un programa (software) sobre unos…",
"Los componentes de la arquitectura de von Neumann son: CPU (unidad de control +…",
"La CPU repite sin parar el ciclo de instrucción: captar la instrucción de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un computador es una máquina que ejecuta un programa (software) sobre unos circuitos (hardware). La segunda: los componentes de la arquitectura de von Neumann son: CPU (unidad de control + ALU + registros), memoria principal (guarda a la vez datos y programa), buses y dispositivos de entrada/salida. Y la tercera: la CPU repite sin parar el ciclo de instrucción: captar la instrucción de memoria (el contador de programa dice cuál), decodificar qué hay que hacer y ejecutar; después el contador avanza a la siguiente.",
"_head": "En pocas ideas",
"_items": [
"Un computador es una máquina que ejecuta un programa (software) sobre unos circuitos…",
"Los componentes de la arquitectura de von Neumann son: CPU (unidad de control + ALU +…",
"La CPU repite sin parar el ciclo de instrucción: captar la instrucción de memoria (el contador…"
]
},
{
"t": "end",
"items": [
"Un computador es una máquina que ejecuta un programa (software) sobre unos circuitos…",
"Los componentes de la arquitectura de von Neumann son: CPU (unidad de control + ALU +…",
"La CPU repite sin parar el ciclo de instrucción: captar la instrucción de memoria (el…"
],
"d": 7,
"say": "Repasemos. Un computador es una máquina que ejecuta un programa (software) sobre unos circuitos (hardware). Los componentes de la arquitectura de von Neumann son: CPU (unidad de control + ALU + registros), memoria principal (guarda a la vez datos y programa), buses y dispositivos de entrada/salida. Con esto ya tienes lo importante de hardware, software y el ciclo de ejecución."
}
]
},
{
"id": "t1-3",
"tema": "T1",
"title": "Unidades de información y órdenes de magnitud",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Unidades de información y órdenes de magnitud",
"sub": "El bit es la unidad mínima (0 o 1); un byte son 8 bits.",
"d": 6,
"cap": "El bit es la unidad mínima (0 o 1); un byte son 8 bits.",
"say": "Vamos con unidades de información y órdenes de magnitud. El bit es la unidad mínima (0 o 1); un byte son 8 bits. Cuidado con los prefijos: los comerciales son decimales (1 kB = 1000 B, 1 MB = 10⁶ B), mientras que los binarios usan potencias de 2 (1 KiB = 1024 B, 1 MiB = 2²⁰ B)."
},
{
"t": "mapa",
"head": "Unidades de información y…",
"items": [
"El bit es la unidad mínima (0 o 1); un byte son 8 bits.",
"Cuidado con los prefijos: los comerciales son decimales (1 kB = 1000 B, 1 MB =…",
"Las velocidades de red se miden en bits por segundo (Mbit/s), y los tamaños de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el bit es la unidad mínima (0 o 1); un byte son 8 bits. La segunda: cuidado con los prefijos: los comerciales son decimales (1 kB = 1000 B, 1 MB = 10⁶ B), mientras que los binarios usan potencias de 2 (1 KiB = 1024 B, 1 MiB = 2²⁰ B). Y la tercera: las velocidades de red se miden en bits por segundo (Mbit/s), y los tamaños de archivo, en bytes : de ahí el error típico de un factor 8.",
"_head": "En pocas ideas",
"_items": [
"El bit es la unidad mínima (0 o 1); un byte son 8 bits.",
"Cuidado con los prefijos: los comerciales son decimales (1 kB = 1000 B, 1 MB = 10⁶ B)…",
"Las velocidades de red se miden en bits por segundo (Mbit/s), y los tamaños de archivo, en…"
]
},
{
"t": "end",
"items": [
"El bit es la unidad mínima (0 o 1); un byte son 8 bits.",
"Cuidado con los prefijos: los comerciales son decimales (1 kB = 1000 B, 1 MB = 10⁶ B)…",
"Las velocidades de red se miden en bits por segundo (Mbit/s), y los tamaños de archivo…"
],
"d": 7,
"say": "Repasemos. El bit es la unidad mínima (0 o 1); un byte son 8 bits. Cuidado con los prefijos: los comerciales son decimales (1 kB = 1000 B, 1 MB = 10⁶ B), mientras que los binarios usan potencias de 2 (1 KiB = 1024 B, 1 MiB = 2²⁰ B). Con esto ya tienes lo importante de unidades de información y órdenes de magnitud."
}
]
},
{
"id": "t1-5",
"tema": "T1",
"title": "Qué es un sistema informático",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Qué es un sistema informático",
"sub": "Un sistema informático son capas que se apoyan unas en otras.",
"d": 6,
"cap": "Cada capa oculta los detalles de la inferior.",
"say": "Vamos con qué es un sistema informático. Un sistema informático son capas que se apoyan unas en otras. Cada capa oculta los detalles de la inferior."
},
{
"t": "img",
"src": "reels-img/t1-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Un programa no habla con el disco directamente: pide al sistema operativo, que sí conoce los detalles del hardware.",
"say": "Mira esta figura del tema. Un programa no habla con el disco directamente: pide al sistema operativo, que sí conoce los detalles del hardware."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Hardware: procesador, memoria, almacenamiento, entrada/salida.",
"Sistema operativo: reparte el hardware entre programas.",
"Aplicaciones: lo que usa el usuario."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, hardware: procesador, memoria, almacenamiento, entrada/salida. Después, sistema operativo: reparte el hardware entre programas. Y por último, aplicaciones: lo que usa el usuario."
},
{
"t": "end",
"items": [
"Un sistema informático son capas que se apoyan unas en otras.",
"Hardware: procesador, memoria, almacenamiento, entrada/salida.",
"Sistema operativo: reparte el hardware entre programas."
],
"d": 7,
"say": "Repasemos. Un sistema informático son capas que se apoyan unas en otras. Hardware: procesador, memoria, almacenamiento, entrada/salida. Con esto ya tienes lo importante de qué es un sistema informático."
}
]
},
{
"id": "t1-6",
"tema": "T1",
"title": "Del programa a la ejecución",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Del programa a la ejecución",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con del programa a la ejecución."
},
{
"t": "img",
"src": "reels-img/t1-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Código fuente escrito en un lenguaje de alto nivel (C).",
"El compilador lo traduce a código máquina y el enlazador une las bibliotecas.",
"El resultado es un ejecutable que el procesador ejecuta.",
"Compilado (C): se traduce antes; suele ser más rápido."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, código fuente escrito en un lenguaje de alto nivel (C). Después, el compilador lo traduce a código máquina y el enlazador une las bibliotecas. Luego, el resultado es un ejecutable que el procesador ejecuta. Y por último, compilado (C): se traduce antes; suele ser más rápido."
},
{
"t": "end",
"items": [
"Código fuente escrito en un lenguaje de alto nivel (C).",
"El compilador lo traduce a código máquina y el enlazador une las bibliotecas.",
"El resultado es un ejecutable que el procesador ejecuta."
],
"d": 7,
"say": "Repasemos. Código fuente escrito en un lenguaje de alto nivel (C). El compilador lo traduce a código máquina y el enlazador une las bibliotecas. Con esto ya tienes lo importante de del programa a la ejecución."
}
]
},
{
"id": "t1-8",
"tema": "T1",
"title": "Cómo se resuelve",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"En el test, lee todas las opciones: suelen incluir una «todas/ninguna». Descarta por una…",
"En teoría, estructura la respuesta en lista: elementos, función de cada uno y un ejemplo."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, en el test, lee todas las opciones: suelen incluir una «todas/ninguna». Descarta por una palabra incorrecta (p. ej. «autómatas flexibles»). Y por último, en teoría, estructura la respuesta en lista: elementos, función de cada uno y un ejemplo."
},
{
"t": "text",
"head": "Cuidado",
"body": "Decir que la E/S se conecta directamente al bus: va a través de controladores. Confundir frecuencia de reloj (velocidad, UC) con ancho de palabra (potencia). Ordenar mal la jerarquía de memoria.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Decir que la E/S se conecta directamente al bus: va a través de controladores. Confundir frecuencia de reloj (velocidad, UC) con ancho de palabra (potencia)."
},
{
"t": "end",
"items": [
"En el test, lee todas las opciones: suelen incluir una «todas/ninguna». Descarta por…",
"En teoría, estructura la respuesta en lista: elementos, función de cada uno y un…"
],
"d": 7,
"say": "Repasemos. En el test, lee todas las opciones: suelen incluir una «todas/ninguna». Descarta por una palabra incorrecta (p. ej. «autómatas flexibles»). En teoría, estructura la respuesta en lista: elementos, función de cada uno y un ejemplo. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t1-9",
"tema": "T1",
"title": "Problema tipo",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Problema tipo",
"sub": "Enunciado (Test de examen) ¿Cuál de las siguientes es cierta? a) Los autómatas son más flexibles y versátiles. b) Los…",
"d": 6,
"cap": "Enunciado (Test de examen) ¿Cuál de las siguientes es cierta? a) Los autómatas son más flexibles y versátiles. b) Los basados en microprocesador son…",
"say": "Vamos con problema tipo. Enunciado (Test de examen) ¿Cuál de las siguientes es cierta? a) Los autómatas son más flexibles y versátiles. b) Los basados en microprocesador son más robustos y estables. c) Un bus de campo ofrece altas prestaciones de velocidad y robustez. d) Ninguna. Y: «Los tipos de memoria primaria ordenados de mayor a menor velocidad de acceso son…» ✓ Ver solución paso a paso Autómatas: robustos y estables pero poco versátiles; micros: flexibles."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Test de examen) ¿Cuál de las siguientes es cierta? a) Los autómatas…",
"Y: «Los tipos de memoria primaria ordenados de mayor a menor velocidad de…",
"Los buses de campo son robustos y de tiempo real, no de «altas prestaciones de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Test de examen) ¿Cuál de las siguientes es cierta? a) Los autómatas son más flexibles y versátiles. b) Los basados en microprocesador son más robustos y estables. c) Un bus de campo ofrece altas prestaciones de velocidad y robustez. d) Ninguna. La segunda: Y: «Los tipos de memoria primaria ordenados de mayor a menor velocidad de acceso son…» ✓ Ver solución paso a paso Autómatas: robustos y estables pero poco versátiles; micros: flexibles. Y la tercera: los buses de campo son robustos y de tiempo real, no de «altas prestaciones de velocidad»: la que mejor encaja con los apuntes es d (si el enunciado solo da a, b y «ninguna», es «ninguna»).",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Test de examen) ¿Cuál de las siguientes es cierta? a) Los autómatas son más…",
"Y: «Los tipos de memoria primaria ordenados de mayor a menor velocidad de acceso son…» ✓ Ver…",
"Los buses de campo son robustos y de tiempo real, no de «altas prestaciones de velocidad»: la…"
]
},
{
"t": "end",
"items": [
"Enunciado (Test de examen) ¿Cuál de las siguientes es cierta? a) Los autómatas son más…",
"Y: «Los tipos de memoria primaria ordenados de mayor a menor velocidad de acceso son…»…",
"Los buses de campo son robustos y de tiempo real, no de «altas prestaciones de…"
],
"d": 7,
"say": "Repasemos. Y: «Los tipos de memoria primaria ordenados de mayor a menor velocidad de acceso son…» ✓ Ver solución paso a paso Autómatas: robustos y estables pero poco versátiles; micros: flexibles. Los buses de campo son robustos y de tiempo real, no de «altas prestaciones de velocidad»: la que mejor encaja con los apuntes es d (si el enunciado solo da a, b y «ninguna», es «ninguna»). Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t2-1",
"tema": "T2",
"title": "Estructura del computador y representación de…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Estructura del computador y representación de la…",
"sub": "Objetivo: Codificar información en binario, convertir entre bases 2, 8, 10 y 16, representar enteros (signo-magnitud…",
"d": 6,
"cap": "Objetivo: Codificar información en binario, convertir entre bases 2, 8, 10 y 16, representar enteros (signo-magnitud, C1, C2, sesgo), detectar…",
"say": "En un minuto, lo esencial de estructura del computador y representación de la información. Objetivo: Codificar información en binario, convertir entre bases 2, 8, 10 y 16, representar enteros (signo-magnitud, C1, C2, sesgo), detectar desbordamiento y manejar el estándar IEEE 754. Necesidad de codificar: el computador solo maneja bits; texto, números, sonido, imágenes e instrucciones son patrones de bits (códigos de E/S como ASCII y Unicode; detección de errores; compresión)."
},
{
"t": "mapa",
"head": "Estructura del computador y…",
"items": [
"Objetivo: Codificar información en binario, convertir entre bases 2, 8, 10 y…",
"Necesidad de codificar: el computador solo maneja bits; texto, números, sonido…",
"Para m símbolos hacen falta n bits con 2^{n-1} Bases: (N=Σ a_{i}b^{i}; de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: objetivo: Codificar información en binario, convertir entre bases 2, 8, 10 y 16, representar enteros (signo-magnitud, C1, C2, sesgo), detectar desbordamiento y manejar el estándar IEEE 754. La segunda: necesidad de codificar: el computador solo maneja bits; texto, números, sonido, imágenes e instrucciones son patrones de bits (códigos de E/S como ASCII y Unicode; detección de errores; compresión). Y la tercera: para m símbolos hacen falta n bits con 2^{n-1} Bases: (N=Σ a_{i}b^{i}; de decimal a base b por divisiones sucesivas; binario ↔ octal agrupando de 3 en 3 y binario ↔ hexadecimal de 4 en 4 (A3C5H = 1010 0011 1100 0101).",
"_head": "En pocas ideas",
"_items": [
"Objetivo: Codificar información en binario, convertir entre bases 2, 8, 10 y 16, representar…",
"Necesidad de codificar: el computador solo maneja bits; texto, números, sonido, imágenes e…",
"Para m símbolos hacen falta n bits con 2^{n-1} Bases: (N=Σ a_{i}b^{i}; de decimal a base b por…"
]
},
{
"t": "end",
"items": [
"Objetivo: Codificar información en binario, convertir entre bases 2, 8, 10 y 16…",
"Necesidad de codificar: el computador solo maneja bits; texto, números, sonido…",
"Para m símbolos hacen falta n bits con 2^{n-1} Bases: (N=Σ a_{i}b^{i}; de decimal a…"
],
"d": 7,
"say": "Repasemos. Objetivo: Codificar información en binario, convertir entre bases 2, 8, 10 y 16, representar enteros (signo-magnitud, C1, C2, sesgo), detectar desbordamiento y manejar el estándar IEEE 754. Necesidad de codificar: el computador solo maneja bits; texto, números, sonido, imágenes e instrucciones son patrones de bits (códigos de E/S como ASCII y Unicode; detección de errores; compresión). Con esto ya tienes lo importante de estructura del computador y representación de la información."
}
]
},
{
"id": "t2-2",
"tema": "T2",
"title": "Binario, hexadecimal y complemento a 2",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Binario, hexadecimal y complemento a 2",
"sub": "Un número binario se lee con potencias de 2: 1011_{2}=8+2+1=11.",
"d": 6,
"cap": "Un número binario se lee con potencias de 2: 1011_{2}=8+2+1=11.",
"say": "Vamos con binario, hexadecimal y complemento a 2. Un número binario se lee con potencias de 2: 1011_{2}=8+2+1=11. Para pasar de decimal a binario, divide sucesivamente entre 2 y lee los restos de abajo arriba."
},
{
"t": "img",
"src": "reels-img/t2-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Un byte tiene 8 bits: de 0 a 255. Cada grupo de 4 bits (nibble) es un dígito hexadecimal, por eso el hexadecimal resume muy bien el binario.",
"say": "Mira esta figura del tema. Un byte tiene 8 bits: de 0 a 255. Cada grupo de 4 bits (nibble) es un dígito hexadecimal, por eso el hexadecimal resume muy bien el binario."
},
{
"t": "mapa",
"head": "Binario, hexadecimal y…",
"items": [
"Un número binario se lee con potencias de 2: 1011_{2}=8+2+1=11.",
"Para pasar de decimal a binario, divide sucesivamente entre 2 y lee los restos…",
"El hexadecimal es solo una forma compacta: cada dígito hexa son 4 bits (A=1010…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un número binario se lee con potencias de 2: 1011_{2}=8+2+1=11. La segunda: para pasar de decimal a binario, divide sucesivamente entre 2 y lee los restos de abajo arriba. Y la tercera: el hexadecimal es solo una forma compacta: cada dígito hexa son 4 bits (A=1010, F=1111).",
"_head": "En pocas ideas",
"_items": [
"Un número binario se lee con potencias de 2: 1011_{2}=8+2+1=11.",
"Para pasar de decimal a binario, divide sucesivamente entre 2 y lee los restos de abajo arriba…",
"El hexadecimal es solo una forma compacta: cada dígito hexa son 4 bits (A=1010, F=1111)."
]
},
{
"t": "end",
"items": [
"Un número binario se lee con potencias de 2: 1011_{2}=8+2+1=11.",
"Para pasar de decimal a binario, divide sucesivamente entre 2 y lee los restos de abajo…",
"El hexadecimal es solo una forma compacta: cada dígito hexa son 4 bits (A=1010, F=1111)."
],
"d": 7,
"say": "Repasemos. Un número binario se lee con potencias de 2: 1011_{2}=8+2+1=11. Para pasar de decimal a binario, divide sucesivamente entre 2 y lee los restos de abajo arriba. Con esto ya tienes lo importante de binario, hexadecimal y complemento a 2."
}
]
},
{
"id": "t2-3",
"tema": "T2",
"title": "Desbordamiento y coma flotante",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Desbordamiento y coma flotante",
"sub": "Si el resultado de una suma no cabe en los bits disponibles hay desbordamiento (overflow).",
"d": 6,
"cap": "Si el resultado de una suma no cabe en los bits disponibles hay desbordamiento (overflow).",
"say": "Vamos con desbordamiento y coma flotante. Si el resultado de una suma no cabe en los bits disponibles hay desbordamiento (overflow). En C2 se detecta cuando dos operandos del mismo signo dan un resultado de signo contrario."
},
{
"t": "img",
"src": "reels-img/t2-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen."
},
{
"t": "mapa",
"head": "Desbordamiento y coma flotante",
"items": [
"Si el resultado de una suma no cabe en los bits disponibles hay desbordamiento…",
"En C2 se detecta cuando dos operandos del mismo signo dan un resultado de signo…",
"El computador no avisa: simplemente se queda con los bits bajos."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: si el resultado de una suma no cabe en los bits disponibles hay desbordamiento (overflow). La segunda: en C2 se detecta cuando dos operandos del mismo signo dan un resultado de signo contrario. Y la tercera: el computador no avisa: simplemente se queda con los bits bajos.",
"_head": "En pocas ideas",
"_items": [
"Si el resultado de una suma no cabe en los bits disponibles hay desbordamiento (overflow).",
"En C2 se detecta cuando dos operandos del mismo signo dan un resultado de signo contrario.",
"El computador no avisa: simplemente se queda con los bits bajos."
]
},
{
"t": "end",
"items": [
"Si el resultado de una suma no cabe en los bits disponibles hay desbordamiento…",
"En C2 se detecta cuando dos operandos del mismo signo dan un resultado de signo…",
"El computador no avisa: simplemente se queda con los bits bajos."
],
"d": 7,
"say": "Repasemos. Si el resultado de una suma no cabe en los bits disponibles hay desbordamiento (overflow). En C2 se detecta cuando dos operandos del mismo signo dan un resultado de signo contrario. Con esto ya tienes lo importante de desbordamiento y coma flotante."
}
]
},
{
"id": "t2-5",
"tema": "T2",
"title": "Representar números en binario",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Representar números en binario",
"sub": "Con n bits se representan 2^{n} valores: de 0 a 2^{n}-1 sin signo.",
"d": 6,
"cap": "Con n bits se representan 2^{n} valores: de 0 a 2^{n}-1 sin signo.",
"say": "Vamos con representar números en binario. Con n bits se representan 2^{n} valores: de 0 a 2^{n}-1 sin signo."
},
{
"t": "img",
"src": "reels-img/t2-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Sube el paso: conversión a binario, a hexadecimal y a complemento a 2.",
"say": "Mira esta figura del tema. Sube el paso: conversión a binario, a hexadecimal y a complemento a 2."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Binario a decimal: 1011_{2}=1·8+0·4+1·2+1·1=11.",
"Decimal a binario: divide entre 2 y lee los restos de abajo arriba .",
"Hexadecimal: cada cifra son 4 bits. 0xB=1011_{2}. Es una forma corta de escribir binario."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, binario a decimal: 1011_{2}=1·8+0·4+1·2+1·1=11. Después, decimal a binario: divide entre 2 y lee los restos de abajo arriba. Y por último, hexadecimal: cada cifra son 4 bits. 0xB=1011_{2}. Es una forma corta de escribir binario."
},
{
"t": "text",
"head": "Números negativos: complemento a 2",
"body": "Escribe el valor absoluto en binario con n bits.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Escribe el valor absoluto en binario con n bits. Invierte todos los bits. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Con n bits se representan 2^{n} valores: de 0 a 2^{n}-1 sin signo.",
"Binario a decimal: 1011_{2}=1·8+0·4+1·2+1·1=11.",
"Decimal a binario: divide entre 2 y lee los restos de abajo arriba ."
],
"d": 7,
"say": "Repasemos. Con n bits se representan 2^{n} valores: de 0 a 2^{n}-1 sin signo. Binario a decimal: 1011_{2}=1·8+0·4+1·2+1·1=11. Con esto ya tienes lo importante de representar números en binario."
}
]
},
{
"id": "t2-6",
"tema": "T2",
"title": "Números reales: coma flotante (IEEE 754)",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Números reales: coma flotante (IEEE 754)",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con números reales: coma flotante (IEEE 754)."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"0\\ \\ 10000001\\ \\ 10010000000000000000000",
"x=(-1)^s\\times1{,}m\\times2^{\\,e-\\text{sesgo}}"
],
"alt": "0 10000001 10010000000000000000000",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que 0 10000001 10010000000000000000000. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un signo s, un exponente e (con sesgo) y una mantisa m.",
"Precisión simple (float): 32 bits (1 + 8 + 23), sesgo 127. Doble (double): 64 bits (1 + 11 +…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un signo s, un exponente e (con sesgo) y una mantisa m. Y por último, precisión simple (float): 32 bits (1 + 8 + 23), sesgo 127. Doble (double): 64 bits (1 + 11 + 52), sesgo 1023."
},
{
"t": "text",
"head": "Ejemplo: convertir 6,25 a float",
"body": "6,25=110,01_{2}=1,1001_{2}×2^{2}.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? 6,25=110,01_{2}=1,1001_{2}×2^{2}. Exponente: 2+127=129=10000001_{2}. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Muchos decimales (como 0,1) no tienen representación exacta en binario. Por eso no se comparan reales con == : se compara |a-b|<ε.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Muchos decimales (como 0,1) no tienen representación exacta en binario. Por eso no se comparan reales con == : se compara |a-b|<ε."
},
{
"t": "end",
"items": [
"0 10000001 10010000000000000000000",
"Un signo s, un exponente e (con sesgo) y una mantisa m.",
"Precisión simple (float): 32 bits (1 + 8 + 23), sesgo 127. Doble (double): 64 bits (1 +…"
],
"d": 7,
"say": "Repasemos. Un signo s, un exponente e (con sesgo) y una mantisa m. Precisión simple (float): 32 bits (1 + 8 + 23), sesgo 127. Doble (double): 64 bits (1 + 11 + 52), sesgo 1023. Con esto ya tienes lo importante de números reales: coma flotante (IEEE 754)."
}
]
},
{
"id": "t2-8",
"tema": "T2",
"title": "Cómo se resuelve",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "img",
"src": "reels-img/t2-8.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "El número se normaliza como 1,m × 2^k. El exponente se guarda con sesgo (+127) y la mantisa solo guarda la parte fraccionaria.",
"say": "Mira esta figura del tema. El número se normaliza como 1,m × 2^k. El exponente se guarda con sesgo (+127) y la mantisa solo guarda la parte fraccionaria."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Negativo en C2: escribe el positivo con los n bits, invierte y suma 1.",
"Leer un C2: si empieza por 1, invierte y suma 1 para obtener el valor absoluto.",
"IEEE 754: pasa a binario, normaliza 1,xxx·2ᵉ, suma 127 al exponente, rellena mantisa con ceros…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, negativo en C2: escribe el positivo con los n bits, invierte y suma 1. Después, leer un C2: si empieza por 1, invierte y suma 1 para obtener el valor absoluto. Y por último, IEEE 754: pasa a binario, normaliza 1,xxx·2ᵉ, suma 127 al exponente, rellena mantisa con ceros hasta 23."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar el +1 en el complemento a 2 (quedándose en C1). Sumar el sesgo al revés (restar 127). Guardar el 1 implícito en la mantisa.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar el +1 en el complemento a 2 (quedándose en C1). Sumar el sesgo al revés (restar 127)."
},
{
"t": "end",
"items": [
"Negativo en C2: escribe el positivo con los n bits, invierte y suma 1.",
"Leer un C2: si empieza por 1, invierte y suma 1 para obtener el valor absoluto.",
"IEEE 754: pasa a binario, normaliza 1,xxx·2ᵉ, suma 127 al exponente, rellena mantisa…"
],
"d": 7,
"say": "Repasemos. Negativo en C2: escribe el positivo con los n bits, invierte y suma 1. Leer un C2: si empieza por 1, invierte y suma 1 para obtener el valor absoluto. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t2-9",
"tema": "T2",
"title": "Decimal a binario paso a paso",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Decimal a binario paso a paso",
"sub": "El método de las divisiones sucesivas convierte un entero decimal a binario: se divide entre 2 hasta llegar a cociente…",
"d": 6,
"cap": "El método de las divisiones sucesivas convierte un entero decimal a binario: se divide entre 2 hasta llegar a cociente 0 y los restos, leídos de…",
"say": "Vamos con decimal a binario paso a paso. El método de las divisiones sucesivas convierte un entero decimal a binario: se divide entre 2 hasta llegar a cociente 0 y los restos, leídos de abajo arriba, son los bits."
},
{
"t": "img",
"src": "reels-img/t2-9.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Cada paso hace una división y apunta su resto. Al final se lee la columna de restos de abajo arriba.",
"say": "Mira esta figura del tema. Cada paso hace una división y apunta su resto. Al final se lee la columna de restos de abajo arriba."
},
{
"t": "text",
"head": "Cuidado",
"body": "Leer los restos de arriba abajo: el primer resto es el bit menos significativo. Parar antes de que el cociente sea 0 y olvidar el último resto. Confundir la división entera con la real: en esta conversión el…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Leer los restos de arriba abajo: el primer resto es el bit menos significativo. Parar antes de que el cociente sea 0 y olvidar el último resto."
},
{
"t": "end",
"items": [
"El método de las divisiones sucesivas convierte un entero decimal a binario: se divide…"
],
"d": 7,
"say": "Repasemos. El método de las divisiones sucesivas convierte un entero decimal a binario: se divide entre 2 hasta llegar a cociente 0 y los restos, leídos de abajo arriba, son los bits. Con esto ya tienes lo importante de decimal a binario paso a paso."
}
]
},
{
"id": "t2-11",
"tema": "T2",
"title": "Binario, hexadecimal y complemento a 2",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Binario, hexadecimal y complemento a 2",
"sub": "Un mismo patrón de bits puede interpretarse sin signo o con signo; el hexadecimal agrupa los bits de 4 en 4.",
"d": 6,
"cap": "Un mismo patrón de bits puede interpretarse sin signo o con signo; el hexadecimal agrupa los bits de 4 en 4.",
"say": "Vamos con binario, hexadecimal y complemento a 2. Un mismo patrón de bits puede interpretarse sin signo o con signo; el hexadecimal agrupa los bits de 4 en 4. Vídeos para aprender y practicar."
},
{
"t": "mapa",
"head": "Binario, hexadecimal y…",
"items": [
"Un mismo patrón de bits puede interpretarse sin signo o con signo; el…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un mismo patrón de bits puede interpretarse sin signo o con signo; el hexadecimal agrupa los bits de 4 en 4. La segunda: vídeos para aprender y practicar. Y la tercera: vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios parecidos paso a paso.",
"_head": "En pocas ideas",
"_items": [
"Un mismo patrón de bits puede interpretarse sin signo o con signo; el hexadecimal agrupa los…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios…"
]
},
{
"t": "end",
"items": [
"Un mismo patrón de bits puede interpretarse sin signo o con signo; el hexadecimal…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 7,
"say": "Repasemos. Un mismo patrón de bits puede interpretarse sin signo o con signo; el hexadecimal agrupa los bits de 4 en 4. Vídeos para aprender y practicar. Con esto ya tienes lo importante de binario, hexadecimal y complemento a 2."
}
]
},
{
"id": "t3-1",
"tema": "T3",
"title": "Programación estructurada y algoritmia en 30 s",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Programación estructurada y algoritmia en 30 s",
"sub": "Objetivo: Definir programa y algoritmo, distinguir paradigmas y niveles de lenguaje, aplicar las reglas de la…",
"d": 6,
"cap": "Objetivo: Definir programa y algoritmo, distinguir paradigmas y niveles de lenguaje, aplicar las reglas de la programación estructurada, leer…",
"say": "En un minuto, lo esencial de programación estructurada y algoritmia. Objetivo: Definir programa y algoritmo, distinguir paradigmas y niveles de lenguaje, aplicar las reglas de la programación estructurada, leer flujogramas y diagramas de estructura, y conocer léxico, sintaxis y semántica de C. Complejidad y abstracción: el software suma la complejidad del problema y la del computador; la abstracción separa lo esencial de lo accesorio: abstracción de datos (significado de los bits: tipos) y de control (estructuras de control y funciones)."
},
{
"t": "mapa",
"head": "Programación estructurada y…",
"items": [
"Objetivo: Definir programa y algoritmo, distinguir paradigmas y niveles de…",
"Complejidad y abstracción: el software suma la complejidad del problema y la…",
"Programa = secuencia finita de instrucciones = algoritmo + datos."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: objetivo: Definir programa y algoritmo, distinguir paradigmas y niveles de lenguaje, aplicar las reglas de la programación estructurada, leer flujogramas y diagramas de estructura, y conocer léxico, sintaxis y semántica de C. La segunda: complejidad y abstracción: el software suma la complejidad del problema y la del computador; la abstracción separa lo esencial de lo accesorio: abstracción de datos (significado de los bits: tipos) y de control (estructuras de control y funciones). Y la tercera: programa = secuencia finita de instrucciones = algoritmo + datos.",
"_head": "En pocas ideas",
"_items": [
"Objetivo: Definir programa y algoritmo, distinguir paradigmas y niveles de lenguaje, aplicar…",
"Complejidad y abstracción: el software suma la complejidad del problema y la del computador…",
"Programa = secuencia finita de instrucciones = algoritmo + datos."
]
},
{
"t": "end",
"items": [
"Objetivo: Definir programa y algoritmo, distinguir paradigmas y niveles de lenguaje…",
"Complejidad y abstracción: el software suma la complejidad del problema y la del…",
"Programa = secuencia finita de instrucciones = algoritmo + datos."
],
"d": 7,
"say": "Repasemos. Programa = secuencia finita de instrucciones = algoritmo + datos. Algoritmo : termina en un número finito de pasos, cada paso definido con precisión, al menos una salida (entradas opcionales), cada operación en tiempo finito. Con esto ya tienes lo importante de programación estructurada y algoritmia."
}
]
},
{
"id": "t3-2",
"tema": "T3",
"title": "Del problema al algoritmo",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Del problema al algoritmo",
"sub": "Un algoritmo es una secuencia finita y ordenada de pasos sin ambigüedad que resuelve un problema.",
"d": 6,
"cap": "Un algoritmo es una secuencia finita y ordenada de pasos sin ambigüedad que resuelve un problema.",
"say": "Vamos con del problema al algoritmo. Un algoritmo es una secuencia finita y ordenada de pasos sin ambigüedad que resuelve un problema. Antes de escribir código conviene: (1) entender qué entra y qué debe salir, (2) resolver a mano un caso pequeño, (3) describir los pasos en pseudocódigo o diagrama de flujo y (4) traducir a C."
},
{
"t": "mapa",
"head": "Del problema al algoritmo",
"items": [
"Un algoritmo es una secuencia finita y ordenada de pasos sin ambigüedad que…",
"Antes de escribir código conviene: (1) entender qué entra y qué debe salir …",
"La programación estructurada demuestra que basta combinar tres estructuras…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un algoritmo es una secuencia finita y ordenada de pasos sin ambigüedad que resuelve un problema. La segunda: antes de escribir código conviene: (1) entender qué entra y qué debe salir, (2) resolver a mano un caso pequeño, (3) describir los pasos en pseudocódigo o diagrama de flujo y (4) traducir a C. Y la tercera: la programación estructurada demuestra que basta combinar tres estructuras: secuencia, selección (si/si no) e iteración (mientras).",
"_head": "En pocas ideas",
"_items": [
"Un algoritmo es una secuencia finita y ordenada de pasos sin ambigüedad que resuelve un…",
"Antes de escribir código conviene: (1) entender qué entra y qué debe salir , (2) resolver a…",
"La programación estructurada demuestra que basta combinar tres estructuras: secuencia …"
]
},
{
"t": "end",
"items": [
"Un algoritmo es una secuencia finita y ordenada de pasos sin ambigüedad que resuelve un…",
"Antes de escribir código conviene: (1) entender qué entra y qué debe salir , (2)…",
"La programación estructurada demuestra que basta combinar tres estructuras: secuencia …"
],
"d": 7,
"say": "Repasemos. Un algoritmo es una secuencia finita y ordenada de pasos sin ambigüedad que resuelve un problema. Antes de escribir código conviene: (1) entender qué entra y qué debe salir, (2) resolver a mano un caso pequeño, (3) describir los pasos en pseudocódigo o diagrama de flujo y (4) traducir a C. Con esto ya tienes lo importante de del problema al algoritmo."
}
]
},
{
"id": "t3-3",
"tema": "T3",
"title": "Traza de un algoritmo y su coste",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Traza de un algoritmo y su coste",
"sub": "La herramienta que más puntos da en examen es la traza : una tabla donde, línea a línea, anotas el valor de cada…",
"d": 6,
"cap": "La herramienta que más puntos da en examen es la traza : una tabla donde, línea a línea, anotas el valor de cada variable.",
"say": "Vamos con traza de un algoritmo y su coste. La herramienta que más puntos da en examen es la traza : una tabla donde, línea a línea, anotas el valor de cada variable. Si dominas la traza, puedes predecir la salida de cualquier programa y encontrar sus errores."
},
{
"t": "img",
"src": "reels-img/t3-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Combinándolas (y anidándolas) se expresa cualquier algoritmo. La condición es siempre una pregunta de sí o no.",
"say": "Mira esta figura del tema. Combinándolas (y anidándolas) se expresa cualquier algoritmo. La condición es siempre una pregunta de sí o no."
},
{
"t": "mapa",
"head": "Traza de un algoritmo y su coste",
"items": [
"La herramienta que más puntos da en examen es la traza : una tabla donde, línea…",
"Si dominas la traza, puedes predecir la salida de cualquier programa y…",
"El coste se estima contando cuántas veces se ejecuta la operación más repetida."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la herramienta que más puntos da en examen es la traza : una tabla donde, línea a línea, anotas el valor de cada variable. La segunda: si dominas la traza, puedes predecir la salida de cualquier programa y encontrar sus errores. Y la tercera: el coste se estima contando cuántas veces se ejecuta la operación más repetida.",
"_head": "En pocas ideas",
"_items": [
"La herramienta que más puntos da en examen es la traza : una tabla donde, línea a línea…",
"Si dominas la traza, puedes predecir la salida de cualquier programa y encontrar sus errores.",
"El coste se estima contando cuántas veces se ejecuta la operación más repetida."
]
},
{
"t": "end",
"items": [
"La herramienta que más puntos da en examen es la traza : una tabla donde, línea a…",
"Si dominas la traza, puedes predecir la salida de cualquier programa y encontrar sus…",
"El coste se estima contando cuántas veces se ejecuta la operación más repetida."
],
"d": 7,
"say": "Repasemos. La herramienta que más puntos da en examen es la traza : una tabla donde, línea a línea, anotas el valor de cada variable. Si dominas la traza, puedes predecir la salida de cualquier programa y encontrar sus errores. Con esto ya tienes lo importante de traza de un algoritmo y su coste."
}
]
},
{
"id": "t3-5",
"tema": "T3",
"title": "Algoritmo: qué se pide de él",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Algoritmo: qué se pide de él",
"sub": "Un algoritmo es una secuencia finita , precisa y no ambigua de pasos que resuelve un problema y termina .",
"d": 6,
"cap": "Un algoritmo es una secuencia finita , precisa y no ambigua de pasos que resuelve un problema y termina .",
"say": "Vamos con algoritmo: qué se pide de él. Un algoritmo es una secuencia finita, precisa y no ambigua de pasos que resuelve un problema y termina."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Entrada, proceso y salida : antes de programar, decide qué datos llegan, qué hay que calcular…",
"Representaciones: pseudocódigo y diagramas de flujo ."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, entrada, proceso y salida : antes de programar, decide qué datos llegan, qué hay que calcular y qué se devuelve. Y por último, representaciones: pseudocódigo y diagramas de flujo."
},
{
"t": "end",
"items": [
"Un algoritmo es una secuencia finita , precisa y no ambigua de pasos que resuelve un…",
"Entrada, proceso y salida : antes de programar, decide qué datos llegan, qué hay que…",
"Representaciones: pseudocódigo y diagramas de flujo ."
],
"d": 7,
"say": "Repasemos. Un algoritmo es una secuencia finita, precisa y no ambigua de pasos que resuelve un problema y termina. Entrada, proceso y salida : antes de programar, decide qué datos llegan, qué hay que calcular y qué se devuelve. Con esto ya tienes lo importante de algoritmo: qué se pide de él."
}
]
},
{
"id": "t3-6",
"tema": "T3",
"title": "Programación estructurada",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Programación estructurada",
"sub": "Evita saltos arbitrarios (goto): el flujo es más fácil de seguir y de comprobar.",
"d": 6,
"cap": "Evita saltos arbitrarios (goto): el flujo es más fácil de seguir y de comprobar.",
"say": "Vamos con programación estructurada. Evita saltos arbitrarios (goto): el flujo es más fácil de seguir y de comprobar."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Secuencia: una instrucción detrás de otra.",
"Selección: elegir un camino según una condición (if).",
"Repetición: repetir mientras se cumpla una condición (while, for)."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, secuencia: una instrucción detrás de otra. Después, selección: elegir un camino según una condición (if). Y por último, repetición: repetir mientras se cumpla una condición (while, for)."
},
{
"t": "text",
"head": "Diseño descendente: cómo atacar un problema grande",
"body": "Describe el problema en una frase.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Describe el problema en una frase. Divídelo en subproblemas más pequeños. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Evita saltos arbitrarios (goto): el flujo es más fácil de seguir y de comprobar.",
"Secuencia: una instrucción detrás de otra.",
"Selección: elegir un camino según una condición (if)."
],
"d": 7,
"say": "Repasemos. Evita saltos arbitrarios (goto): el flujo es más fácil de seguir y de comprobar. Secuencia: una instrucción detrás de otra. Con esto ya tienes lo importante de programación estructurada."
}
]
},
{
"id": "t3-8",
"tema": "T3",
"title": "Cómo se resuelve",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "img",
"src": "reels-img/t3-8.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Con a = 7 y b = 3 el rombo responde «sí» y mayor vale 7. Probar el diagrama con casos pequeños detecta errores de lógica antes de escribir código.",
"say": "Mira esta figura del tema. Con a = 7 y b = 3 el rombo responde «sí» y mayor vale 7. Probar el diagrama con casos pequeños detecta errores de lógica antes de escribir código."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Ante un diagrama de estructura: cuenta cajas = funciones; las flechas hacia abajo son…",
"Escribe primero los prototipos, luego main con las llamadas en el orden del diagrama, y por…",
"Flujograma → código: rombo = if/while; mira si la condición se evalúa antes (while) o después…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, ante un diagrama de estructura: cuenta cajas = funciones; las flechas hacia abajo son parámetros de entrada, hacia arriba valores devueltos (return o punteros). Después, escribe primero los prototipos, luego main con las llamadas en el orden del diagrama, y por último cada función. Y por último, flujograma → código: rombo = if/while; mira si la condición se evalúa antes (while) o después (do-while)."
},
{
"t": "text",
"head": "Cuidado",
"body": "Confundir diagrama de estructura (funciones) con flujograma (flujo dentro de una función) o con un diagrama ER (bases de datos). Decir que un algoritmo necesita entradas: no; necesita al menos una salida.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Confundir diagrama de estructura (funciones) con flujograma (flujo dentro de una función) o con un diagrama ER (bases de datos). Decir que un algoritmo necesita entradas: no; necesita al menos una salida."
},
{
"t": "end",
"items": [
"Ante un diagrama de estructura: cuenta cajas = funciones; las flechas hacia abajo son…",
"Escribe primero los prototipos, luego main con las llamadas en el orden del diagrama, y…",
"Flujograma → código: rombo = if/while; mira si la condición se evalúa antes (while) o…"
],
"d": 7,
"say": "Repasemos. Ante un diagrama de estructura: cuenta cajas = funciones; las flechas hacia abajo son parámetros de entrada, hacia arriba valores devueltos (return o punteros). Escribe primero los prototipos, luego main con las llamadas en el orden del diagrama, y por último cada función. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t3-9",
"tema": "T3",
"title": "Problema tipo",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Problema tipo",
"sub": "Enunciado (Test de examen) «Con respecto al diagrama de estructura: a) es muy utilizado en la POO; b) permite diseñar…",
"d": 6,
"cap": "Enunciado (Test de examen) «Con respecto al diagrama de estructura: a) es muy utilizado en la POO; b) permite diseñar una base de datos; c) cambia la…",
"say": "Vamos con problema tipo. Enunciado (Test de examen) «Con respecto al diagrama de estructura: a) es muy utilizado en la POO; b) permite diseñar una base de datos; c) cambia la notación según el lenguaje; d) todas son falsas.» Y: «¿Cuál es falsa sobre el concepto de algoritmo? … c) debe tener al menos una salida y al menos una entrada; d) debe tener al menos una salida pero puede no tener ninguna entrada.» ✓ Ver solución paso a paso El diagrama de estructura es propio del diseño estructurado, no de la POO ni de las BD, y su notación no depende del lenguaje: d. Sobre el algoritmo, la falsa es c (no hay restricción sobre las entradas)."
},
{
"t": "img",
"src": "reels-img/t3-9.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Test de examen) «Con respecto al diagrama de estructura: a) es muy…",
"Sobre el algoritmo, la falsa es c (no hay restricción sobre las entradas)."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Test de examen) «Con respecto al diagrama de estructura: a) es muy utilizado en la POO; b) permite diseñar una base de datos; c) cambia la notación según el lenguaje; d) todas son falsas.» Y: «¿Cuál es falsa sobre el concepto de algoritmo? … c) debe tener al menos una salida y al menos una entrada; d) debe tener al menos una salida pero puede no tener ninguna entrada.» ✓ Ver solución paso a paso El diagrama de estructura es propio del diseño estructurado, no de la POO ni de las BD, y su notación no depende del lenguaje: d. La segunda: sobre el algoritmo, la falsa es c (no hay restricción sobre las entradas).",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Test de examen) «Con respecto al diagrama de estructura: a) es muy utilizado en la…",
"Sobre el algoritmo, la falsa es c (no hay restricción sobre las entradas)."
]
},
{
"t": "end",
"items": [
"Enunciado (Test de examen) «Con respecto al diagrama de estructura: a) es muy utilizado…",
"Sobre el algoritmo, la falsa es c (no hay restricción sobre las entradas)."
],
"d": 7,
"say": "Repasemos. Sobre el algoritmo, la falsa es c (no hay restricción sobre las entradas). Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t4-1",
"tema": "T4",
"title": "Tipos de datos primitivos y entrada/salida en…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Tipos de datos primitivos y entrada/salida en 30 s",
"sub": "Objetivo: Declarar variables y constantes, usar los tipos primitivos de C, los operadores y su precedencia, las…",
"d": 6,
"cap": "Objetivo: Declarar variables y constantes, usar los tipos primitivos de C, los operadores y su precedencia, las conversiones implícitas y explícitas…",
"say": "En un minuto, lo esencial de tipos de datos primitivos y entrada/salida. Objetivo: Declarar variables y constantes, usar los tipos primitivos de C, los operadores y su precedencia, las conversiones implícitas y explícitas, y las funciones printf/scanf con sus formatos. Un tipo de dato define el conjunto de valores y las operaciones."
},
{
"t": "img",
"src": "reels-img/t4-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Predice el resultado antes de destaparlo: es la pregunta 3-7 de cualquier test.",
"say": "Mira esta figura del tema. Predice el resultado antes de destaparlo: es la pregunta 3-7 de cualquier test."
},
{
"t": "mapa",
"head": "Tipos de datos primitivos y…",
"items": [
"Objetivo: Declarar variables y constantes, usar los tipos primitivos de C, los…",
"Un tipo de dato define el conjunto de valores y las operaciones.",
"Primitivos de C: char (1 byte), short , int , long , float , double , void …"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: objetivo: Declarar variables y constantes, usar los tipos primitivos de C, los operadores y su precedencia, las conversiones implícitas y explícitas, y las funciones printf/scanf con sus formatos. La segunda: un tipo de dato define el conjunto de valores y las operaciones. Y la tercera: primitivos de C: char (1 byte), short, int, long, float, double, void; compuestos: vectores, estructuras, uniones, punteros, enumerados.",
"_head": "En pocas ideas",
"_items": [
"Objetivo: Declarar variables y constantes, usar los tipos primitivos de C, los operadores y su…",
"Un tipo de dato define el conjunto de valores y las operaciones.",
"Primitivos de C: char (1 byte), short , int , long , float , double , void ; compuestos…"
]
},
{
"t": "end",
"items": [
"Objetivo: Declarar variables y constantes, usar los tipos primitivos de C, los…",
"Un tipo de dato define el conjunto de valores y las operaciones.",
"Primitivos de C: char (1 byte), short , int , long , float , double , void ; compuestos…"
],
"d": 7,
"say": "Repasemos. Objetivo: Declarar variables y constantes, usar los tipos primitivos de C, los operadores y su precedencia, las conversiones implícitas y explícitas, y las funciones printf/scanf con sus formatos. Un tipo de dato define el conjunto de valores y las operaciones. Con esto ya tienes lo importante de tipos de datos primitivos y entrada/salida."
}
]
},
{
"id": "t4-2",
"tema": "T4",
"title": "Tipos de datos y por qué importan",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Tipos de datos y por qué importan",
"sub": "Cada variable en C tiene un tipo que decide cuántos bytes ocupa y cómo se interpretan sus bits: char (1 byte), int…",
"d": 6,
"cap": "Cada variable en C tiene un tipo que decide cuántos bytes ocupa y cómo se interpretan sus bits: char (1 byte), int (normalmente 4), float (4) y…",
"say": "Vamos con tipos de datos y por qué importan. Cada variable en C tiene un tipo que decide cuántos bytes ocupa y cómo se interpretan sus bits: char (1 byte), int (normalmente 4), float (4) y double (8). Con enteros, la división trunca : 7/2 vale 3."
},
{
"t": "img",
"src": "reels-img/t4-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Elegir el tipo es un compromiso: float ocupa la mitad que double pero solo garantiza unas 7 cifras significativas.",
"say": "Mira esta figura del tema. Elegir el tipo es un compromiso: float ocupa la mitad que double pero solo garantiza unas 7 cifras significativas."
},
{
"t": "mapa",
"head": "Tipos de datos y por qué…",
"items": [
"Cada variable en C tiene un tipo que decide cuántos bytes ocupa y cómo se…",
"Con enteros, la división trunca : 7/2 vale 3.",
"Si algún operando es real, la operación se hace en real: 7/2.0 vale 3,5."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: cada variable en C tiene un tipo que decide cuántos bytes ocupa y cómo se interpretan sus bits: char (1 byte), int (normalmente 4), float (4) y double (8). La segunda: con enteros, la división trunca : 7/2 vale 3. Y la tercera: si algún operando es real, la operación se hace en real: 7/2.0 vale 3,5.",
"_head": "En pocas ideas",
"_items": [
"Cada variable en C tiene un tipo que decide cuántos bytes ocupa y cómo se interpretan sus…",
"Con enteros, la división trunca : 7/2 vale 3.",
"Si algún operando es real, la operación se hace en real: 7/2.0 vale 3,5."
]
},
{
"t": "end",
"items": [
"Cada variable en C tiene un tipo que decide cuántos bytes ocupa y cómo se interpretan…",
"Con enteros, la división trunca : 7/2 vale 3.",
"Si algún operando es real, la operación se hace en real: 7/2.0 vale 3,5."
],
"d": 7,
"say": "Repasemos. Cada variable en C tiene un tipo que decide cuántos bytes ocupa y cómo se interpretan sus bits: char (1 byte), int (normalmente 4), float (4) y double (8). Con enteros, la división trunca : 7/2 vale 3. Con esto ya tienes lo importante de tipos de datos y por qué importan."
}
]
},
{
"id": "t4-3",
"tema": "T4",
"title": "Entrada y salida con formato",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Entrada y salida con formato",
"sub": "printf usa especificadores: %d entero, %f real, %c carácter, %s cadena.",
"d": 6,
"cap": "printf usa especificadores: %d entero, %f real, %c carácter, %s cadena.",
"say": "Vamos con entrada y salida con formato. printf usa especificadores: %d entero, %f real, %c carácter, %s cadena. Con modificadores: %5.2f = ancho 5 y 2 decimales; %-5d = alineado a la izquierda; %05d = relleno con ceros."
},
{
"t": "mapa",
"head": "Entrada y salida con formato",
"items": [
"printf usa especificadores: %d entero, %f real, %c carácter, %s cadena.",
"Con modificadores: %5.2f = ancho 5 y 2 decimales; %-5d = alineado a la…",
"scanf necesita la dirección de la variable ( &x ) y el especificador exacto: %d…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: printf usa especificadores: %d entero, %f real, %c carácter, %s cadena. La segunda: con modificadores: %5.2f = ancho 5 y 2 decimales; %-5d = alineado a la izquierda; %05d = relleno con ceros. Y la tercera: scanf necesita la dirección de la variable ( &x ) y el especificador exacto: %d para int, %lf para double.",
"_head": "En pocas ideas",
"_items": [
"printf usa especificadores: %d entero, %f real, %c carácter, %s cadena.",
"Con modificadores: %5.2f = ancho 5 y 2 decimales; %-5d = alineado a la izquierda; %05d =…",
"scanf necesita la dirección de la variable ( &x ) y el especificador exacto: %d para int , %lf…"
]
},
{
"t": "end",
"items": [
"printf usa especificadores: %d entero, %f real, %c carácter, %s cadena.",
"Con modificadores: %5.2f = ancho 5 y 2 decimales; %-5d = alineado a la izquierda; %05d…",
"scanf necesita la dirección de la variable ( &x ) y el especificador exacto: %d para…"
],
"d": 7,
"say": "Repasemos. printf usa especificadores: %d entero, %f real, %c carácter, %s cadena. Con modificadores: %5.2f = ancho 5 y 2 decimales; %-5d = alineado a la izquierda; %05d = relleno con ceros. Con esto ya tienes lo importante de entrada y salida con formato."
}
]
},
{
"id": "t4-5",
"tema": "T4",
"title": "Tipos de datos en C",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Tipos de datos en C",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con tipos de datos en C."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Enteros: char (1 byte), short , int (normalmente 4 bytes), long . Con o sin signo.",
"Reales: float (4 bytes), double (8 bytes).",
"Carácter: char , que guarda un código (ASCII): 'A' vale 65."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, enteros: char (1 byte), short, int (normalmente 4 bytes), long. Con o sin signo. Después, reales: float (4 bytes), double (8 bytes). Y por último, carácter: char, que guarda un código (ASCII): 'A' vale 65."
},
{
"t": "text",
"head": "Cuidado",
"body": "División entera: 7/2 vale 3, no 3,5. Si uno de los dos es real ( 7/2.0 ), la división es real. El operador % da el resto.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. División entera: 7/2 vale 3, no 3,5. Si uno de los dos es real ( 7/2.0 ), la división es real."
},
{
"t": "end",
"items": [
"Enteros: char (1 byte), short , int (normalmente 4 bytes), long . Con o sin signo.",
"Reales: float (4 bytes), double (8 bytes).",
"Carácter: char , que guarda un código (ASCII): 'A' vale 65."
],
"d": 7,
"say": "Repasemos. Enteros: char (1 byte), short, int (normalmente 4 bytes), long. Con o sin signo. Reales: float (4 bytes), double (8 bytes). Con esto ya tienes lo importante de tipos de datos en C."
}
]
},
{
"id": "t4-6",
"tema": "T4",
"title": "Variables, constantes y expresiones",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Variables, constantes y expresiones",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con variables, constantes y expresiones."
},
{
"t": "img",
"src": "reels-img/t4-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Si el especificador no coincide con el tipo (por ejemplo %d con un float), el resultado es basura aunque el programa compile.",
"say": "Mira esta figura del tema. Si el especificador no coincide con el tipo (por ejemplo %d con un float), el resultado es basura aunque el programa compile."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Una variable es un nombre para una posición de memoria con un tipo. Hay que declararla e…",
"Asignación = frente a comparación == : confundirlos es un error clásico.",
"Precedencia: * , / , % antes que + , - . Si dudas, pon paréntesis."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, una variable es un nombre para una posición de memoria con un tipo. Hay que declararla e inicializarla antes de usarla: sin inicializar, contiene basura. Después, asignación = frente a comparación == : confundirlos es un error clásico. Y por último, precedencia: *, /, % antes que +, -. Si dudas, pon paréntesis."
},
{
"t": "text",
"head": "Entrada y salida con printf y scanf",
"body": "Los formatos : %d (int), %f (float), %lf (double en scanf ), %c (char), %s (cadena). scanf(\"%d\", &n); : el & pasa la dirección de la variable para que scanf pueda escribir en ella.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Los formatos : %d (int), %f (float), %lf (double en scanf ), %c (char), %s (cadena). scanf(\"%d\", &n); : el & pasa la dirección de la variable para que scanf pueda escribir en ella. Cuidado. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Una variable es un nombre para una posición de memoria con un tipo. Hay que declararla…",
"Asignación = frente a comparación == : confundirlos es un error clásico.",
"Precedencia: * , / , % antes que + , - . Si dudas, pon paréntesis."
],
"d": 7,
"say": "Repasemos. Una variable es un nombre para una posición de memoria con un tipo. Hay que declararla e inicializarla antes de usarla: sin inicializar, contiene basura. Asignación = frente a comparación == : confundirlos es un error clásico. Con esto ya tienes lo importante de variables, constantes y expresiones."
}
]
},
{
"id": "t4-8",
"tema": "T4",
"title": "Cómo se resuelve",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para «¿qué imprime?»: anota el tipo de cada subexpresión; si los dos operandos son enteros la…",
"Resuelve de dentro a fuera respetando precedencia y asociatividad (asignación de derecha a…",
"Comprueba los formatos de printf frente a los tipos: un %d con un double imprime basura."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, para «¿qué imprime?»: anota el tipo de cada subexpresión; si los dos operandos son enteros la división es entera. Después, resuelve de dentro a fuera respetando precedencia y asociatividad (asignación de derecha a izquierda). Y por último, comprueba los formatos de printf frente a los tipos: un %d con un double imprime basura."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar & en scanf (o ponerlo en una cadena). Comparar con = en vez de ==. Creer que (double)(1/2) es 0.5. %lf con float en scanf (float usa %f).",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar & en scanf (o ponerlo en una cadena). Comparar con = en vez de ==."
},
{
"t": "end",
"items": [
"Para «¿qué imprime?»: anota el tipo de cada subexpresión; si los dos operandos son…",
"Resuelve de dentro a fuera respetando precedencia y asociatividad (asignación de…",
"Comprueba los formatos de printf frente a los tipos: un %d con un double imprime basura."
],
"d": 7,
"say": "Repasemos. Para «¿qué imprime?»: anota el tipo de cada subexpresión; si los dos operandos son enteros la división es entera. Resuelve de dentro a fuera respetando precedencia y asociatividad (asignación de derecha a izquierda). Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t5-1",
"tema": "T5",
"title": "Estructuras de control: selección y repetición…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Estructuras de control: selección y repetición en 30 s",
"sub": "Objetivo: Resolver problemas con if, if-else, switch, while, do-while y for, anidar y apilar estructuras, validar…",
"d": 6,
"cap": "Objetivo: Resolver problemas con if, if-else, switch, while, do-while y for, anidar y apilar estructuras, validar entradas con bucles y evitar…",
"say": "En un minuto, lo esencial de estructuras de control: selección y repetición. Objetivo: Resolver problemas con if, if-else, switch, while, do-while y for, anidar y apilar estructuras, validar entradas con bucles y evitar break/continue. Selección: única ( if ), con alternativa ( if-else, cadenas else if ) y múltiple ( switch(expr){case k: … break; default: …}, solo con enteros/char; sin break cae al siguiente case)."
},
{
"t": "img",
"src": "reels-img/t5-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "while y for comprueban antes de entrar; do-while comprueba al salir. La flecha inferior es la vuelta al principio del bucle.",
"say": "Mira esta figura del tema. while y for comprueban antes de entrar; do-while comprueba al salir. La flecha inferior es la vuelta al principio del bucle."
},
{
"t": "mapa",
"head": "Estructuras de control…",
"items": [
"Objetivo: Resolver problemas con if, if-else, switch, while, do-while y for…",
"Selección: única ( if ), con alternativa ( if-else , cadenas else if ) y…",
"Repetición : while (evalúa antes, 0 o más veces), do-while (evalúa después, al…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: objetivo: Resolver problemas con if, if-else, switch, while, do-while y for, anidar y apilar estructuras, validar entradas con bucles y evitar break/continue. La segunda: selección: única ( if ), con alternativa ( if-else, cadenas else if ) y múltiple ( switch(expr){case k: … break; default: …}, solo con enteros/char; sin break cae al siguiente case). Y la tercera: repetición : while (evalúa antes, 0 o más veces), do-while (evalúa después, al menos una vez: ideal para menús y para validar entradas ), for(ini; cond; inc) (contadores conocidos). break sale del bucle y continue salta a la siguiente iteración: evitarlos con banderas.",
"_head": "En pocas ideas",
"_items": [
"Objetivo: Resolver problemas con if, if-else, switch, while, do-while y for, anidar y apilar…",
"Selección: única ( if ), con alternativa ( if-else , cadenas else if ) y múltiple (…",
"Repetición : while (evalúa antes, 0 o más veces), do-while (evalúa después, al menos una vez…"
]
},
{
"t": "end",
"items": [
"Objetivo: Resolver problemas con if, if-else, switch, while, do-while y for, anidar y…",
"Selección: única ( if ), con alternativa ( if-else , cadenas else if ) y múltiple (…",
"Repetición : while (evalúa antes, 0 o más veces), do-while (evalúa después, al menos…"
],
"d": 7,
"say": "Repasemos. Objetivo: Resolver problemas con if, if-else, switch, while, do-while y for, anidar y apilar estructuras, validar entradas con bucles y evitar break/continue. Selección: única ( if ), con alternativa ( if-else, cadenas else if ) y múltiple ( switch(expr){case k: … break; default: …}, solo con enteros/char; sin break cae al siguiente case). Con esto ya tienes lo importante de estructuras de control: selección y repetición."
}
]
},
{
"id": "t5-2",
"tema": "T5",
"title": "Selección: if, else y switch",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Selección: if, else y switch",
"sub": "if (cond) {…} else {…} ejecuta un bloque u otro según una condición.",
"d": 6,
"cap": "if (cond) {…} else {…} ejecuta un bloque u otro según una condición.",
"say": "Vamos con selección: if, else y switch. if (cond) {…} else {…} ejecuta un bloque u otro según una condición. Un valor distinto de 0 es «verdadero»."
},
{
"t": "img",
"src": "reels-img/t5-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "if sin else se salta el bloque cuando la condición es falsa; if-else siempre ejecuta exactamente una de las dos ramas; switch elige entre varios…",
"say": "Mira esta figura del tema. if sin else se salta el bloque cuando la condición es falsa; if-else siempre ejecuta exactamente una de las dos ramas; switch elige entre varios valores enteros."
},
{
"t": "mapa",
"head": "Selección: if, else y switch",
"items": [
"if (cond) {…} else {…} ejecuta un bloque u otro según una condición.",
"Un valor distinto de 0 es «verdadero».",
"Combina condiciones con && (y), || (o) y !"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: if (cond) {…} else {…} ejecuta un bloque u otro según una condición. La segunda: un valor distinto de 0 es «verdadero». Y la tercera: combina condiciones con && (y), || (o) y !",
"_head": "En pocas ideas",
"_items": [
"if (cond) {…} else {…} ejecuta un bloque u otro según una condición.",
"Un valor distinto de 0 es «verdadero».",
"Combina condiciones con && (y), || (o) y !"
]
},
{
"t": "end",
"items": [
"if (cond) {…} else {…} ejecuta un bloque u otro según una condición.",
"Un valor distinto de 0 es «verdadero».",
"Combina condiciones con && (y), || (o) y !"
],
"d": 7,
"say": "Repasemos. if (cond) {…} else {…} ejecuta un bloque u otro según una condición. Un valor distinto de 0 es «verdadero». Con esto ya tienes lo importante de selección: if, else y switch."
}
]
},
{
"id": "t5-3",
"tema": "T5",
"title": "Repetición: while, do-while, for",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Repetición: while, do-while, for",
"sub": "Elige el bucle por la pregunta: ¿sé cuántas vueltas? → for .",
"d": 6,
"cap": "Elige el bucle por la pregunta: ¿sé cuántas vueltas? → for .",
"say": "Vamos con repetición: while, do-while, for. Elige el bucle por la pregunta: ¿sé cuántas vueltas? → for. ¿Repito mientras se cumpla algo, quizá ninguna vez? → while."
},
{
"t": "mapa",
"head": "Repetición: while, do-while, for",
"items": [
"Elige el bucle por la pregunta: ¿sé cuántas vueltas? → for .",
"¿Repito mientras se cumpla algo, quizá ninguna vez? → while .",
"¿Debe ejecutarse al menos una vez (p. ej., validar una entrada)? → do-while ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: elige el bucle por la pregunta: ¿sé cuántas vueltas? → for. La segunda: ¿Repito mientras se cumpla algo, quizá ninguna vez? → while. Y la tercera: ¿Debe ejecutarse al menos una vez (p. ej., validar una entrada)? → do-while.",
"_head": "En pocas ideas",
"_items": [
"Elige el bucle por la pregunta: ¿sé cuántas vueltas? → for .",
"¿Repito mientras se cumpla algo, quizá ninguna vez? → while .",
"¿Debe ejecutarse al menos una vez (p. ej., validar una entrada)? → do-while ."
]
},
{
"t": "end",
"items": [
"Elige el bucle por la pregunta: ¿sé cuántas vueltas? → for .",
"¿Repito mientras se cumpla algo, quizá ninguna vez? → while .",
"¿Debe ejecutarse al menos una vez (p. ej., validar una entrada)? → do-while ."
],
"d": 7,
"say": "Repasemos. Elige el bucle por la pregunta: ¿sé cuántas vueltas? → for. ¿Repito mientras se cumpla algo, quizá ninguna vez? → while. Con esto ya tienes lo importante de repetición: while, do-while, for."
}
]
},
{
"id": "t5-5",
"tema": "T5",
"title": "Selección: elegir un camino",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Selección: elegir un camino",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con selección: elegir un camino."
},
{
"t": "img",
"src": "reels-img/t5-5.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"if / else if / else : se ejecuta solo la primera rama cuya condición sea cierta.",
"switch : para elegir entre valores concretos de un entero o carácter. Cada case acaba con…",
"En C, 0 es falso y cualquier otro valor es verdadero. Operadores: && (y), || (o), ! (no)."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, if / else if / else : se ejecuta solo la primera rama cuya condición sea cierta. Después, switch : para elegir entre valores concretos de un entero o carácter. Cada case acaba con break; si lo olvidas, «cae» al siguiente. Y por último, en C, 0 es falso y cualquier otro valor es verdadero. Operadores: && (y), || (o), ! (no)."
},
{
"t": "text",
"head": "Cuidado",
"body": "if (x = 5) asigna, no compara. Escribe == .",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. if (x = 5) asigna, no compara. Escribe ==."
},
{
"t": "end",
"items": [
"if / else if / else : se ejecuta solo la primera rama cuya condición sea cierta.",
"switch : para elegir entre valores concretos de un entero o carácter. Cada case acaba…",
"En C, 0 es falso y cualquier otro valor es verdadero. Operadores: && (y), || (o), !…"
],
"d": 7,
"say": "Repasemos. if / else if / else : se ejecuta solo la primera rama cuya condición sea cierta. switch : para elegir entre valores concretos de un entero o carácter. Cada case acaba con break; si lo olvidas, «cae» al siguiente. Con esto ya tienes lo importante de selección: elegir un camino."
}
]
},
{
"id": "t5-6",
"tema": "T5",
"title": "Repetición: elegir el bucle adecuado",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Repetición: elegir el bucle adecuado",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con repetición: elegir el bucle adecuado."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"for : cuando sabes cuántas veces repetir.",
"while : repetir mientras se cumpla una condición (puede ejecutarse 0 veces).",
"do ... while : la condición se comprueba al final (al menos una vez). Útil para validar una…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, for : cuando sabes cuántas veces repetir. Después, while : repetir mientras se cumpla una condición (puede ejecutarse 0 veces). Y por último, do... while : la condición se comprueba al final (al menos una vez). Útil para validar una entrada."
},
{
"t": "text",
"head": "Cómo comprobar un bucle: tres preguntas",
"body": "Inicialización: ¿las variables empiezan con el valor correcto?",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Inicialización: ¿las variables empiezan con el valor correcto? Terminación: ¿hay algo dentro del bucle que haga falsa la condición? Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"for : cuando sabes cuántas veces repetir.",
"while : repetir mientras se cumpla una condición (puede ejecutarse 0 veces).",
"do ... while : la condición se comprueba al final (al menos una vez). Útil para validar…"
],
"d": 7,
"say": "Repasemos. for : cuando sabes cuántas veces repetir. while : repetir mientras se cumpla una condición (puede ejecutarse 0 veces). Con esto ya tienes lo importante de repetición: elegir el bucle adecuado."
}
]
},
{
"id": "t5-8",
"tema": "T5",
"title": "Cómo se resuelve",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Decide la estructura por la pregunta: ¿se sabe cuántas veces? for; ¿al menos una vez?…",
"Escribe la condición de continuar, no la de parar (while(x<0 || x>10) repite mientras sea…",
"Traza a mano dos o tres iteraciones con una tabla de variables antes de dar por bueno el bucle."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, decide la estructura por la pregunta: ¿se sabe cuántas veces? for; ¿al menos una vez? do-while; ¿quizá ninguna? while. Después, escribe la condición de continuar, no la de parar (while(x<0 || x>10) repite mientras sea inválido). Y por último, traza a mano dos o tres iteraciones con una tabla de variables antes de dar por bueno el bucle."
},
{
"t": "text",
"head": "Cuidado",
"body": "Punto y coma tras el for o el while ( while(c); bucle vacío). Olvidar break en el switch. Condición con = en vez de ==; comparar cadenas con == (usa strcmp). Bucle que nunca modifica su variable de control.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Punto y coma tras el for o el while ( while(c); bucle vacío). Olvidar break en el switch."
},
{
"t": "end",
"items": [
"Decide la estructura por la pregunta: ¿se sabe cuántas veces? for; ¿al menos una vez?…",
"Escribe la condición de continuar, no la de parar (while(x<0 || x>10) repite mientras…",
"Traza a mano dos o tres iteraciones con una tabla de variables antes de dar por bueno…"
],
"d": 7,
"say": "Repasemos. Decide la estructura por la pregunta: ¿se sabe cuántas veces? for; ¿al menos una vez? do-while; ¿quizá ninguna? while. Escribe la condición de continuar, no la de parar (while(x<0 || x>10) repite mientras sea inválido). Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t6-1",
"tema": "T6",
"title": "Tipos estructurados de datos: vectores…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Tipos estructurados de datos: vectores, matrices y cadenas…",
"sub": "Objetivo: Declarar y recorrer vectores y matrices, pasarlos a funciones, buscar (lineal y binaria), ordenar (burbuja) y…",
"d": 6,
"cap": "Objetivo: Declarar y recorrer vectores y matrices, pasarlos a funciones, buscar (lineal y binaria), ordenar (burbuja) y manejar cadenas de caracteres.",
"say": "En un minuto, lo esencial de tipos estructurados de datos: vectores, matrices y cadenas. Objetivo: Declarar y recorrer vectores y matrices, pasarlos a funciones, buscar (lineal y binaria), ordenar (burbuja) y manejar cadenas de caracteres. Un vector almacena secuencialmente en memoria una cantidad fija de elementos del mismo tipo, accesibles por índice de 0 a tamaño−1: int v[10]; float a[100]; char s[3]={'d','5','*'}; short serie[]={1,3,6};."
},
{
"t": "img",
"src": "reels-img/t6-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Como las celdas son del mismo tamaño, el ordenador calcula la dirección del elemento i multiplicando. La matriz se guarda fila a fila.",
"say": "Mira esta figura del tema. Como las celdas son del mismo tamaño, el ordenador calcula la dirección del elemento i multiplicando. La matriz se guarda fila a fila."
},
{
"t": "mapa",
"head": "Tipos estructurados de datos…",
"items": [
"Objetivo: Declarar y recorrer vectores y matrices, pasarlos a funciones, buscar…",
"Un vector almacena secuencialmente en memoria una cantidad fija de elementos…",
"Son estructuras estáticas (no crecen); C no comprueba los límites."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: objetivo: Declarar y recorrer vectores y matrices, pasarlos a funciones, buscar (lineal y binaria), ordenar (burbuja) y manejar cadenas de caracteres. La segunda: un vector almacena secuencialmente en memoria una cantidad fija de elementos del mismo tipo, accesibles por índice de 0 a tamaño−1: int v[10]; float a[100]; char s[3]={'d','5','*'}; short serie[]={1,3,6};. Y la tercera: son estructuras estáticas (no crecen); C no comprueba los límites.",
"_head": "En pocas ideas",
"_items": [
"Objetivo: Declarar y recorrer vectores y matrices, pasarlos a funciones, buscar (lineal y…",
"Un vector almacena secuencialmente en memoria una cantidad fija de elementos del mismo tipo…",
"Son estructuras estáticas (no crecen); C no comprueba los límites."
]
},
{
"t": "end",
"items": [
"Objetivo: Declarar y recorrer vectores y matrices, pasarlos a funciones, buscar (lineal…",
"Un vector almacena secuencialmente en memoria una cantidad fija de elementos del mismo…",
"Son estructuras estáticas (no crecen); C no comprueba los límites."
],
"d": 7,
"say": "Repasemos. Objetivo: Declarar y recorrer vectores y matrices, pasarlos a funciones, buscar (lineal y binaria), ordenar (burbuja) y manejar cadenas de caracteres. Son estructuras estáticas (no crecen); C no comprueba los límites. Con esto ya tienes lo importante de tipos estructurados de datos: vectores, matrices y cadenas."
}
]
},
{
"id": "t6-2",
"tema": "T6",
"title": "Vectores y matrices: la memoria como una fila…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Vectores y matrices: la memoria como una fila de cajas",
"sub": "Un vector int v[6] reserva 6 enteros contiguos, numerados de 0 a 5 .",
"d": 6,
"cap": "Un vector int v[6] reserva 6 enteros contiguos, numerados de 0 a 5 .",
"say": "Vamos con vectores y matrices: la memoria como una fila de cajas. Un vector int v[6] reserva 6 enteros contiguos, numerados de 0 a 5. Acceder a v[6] es un error (C no lo comprueba: lee o escribe memoria ajena)."
},
{
"t": "img",
"src": "reels-img/t6-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Las funciones de recorren la cadena hasta encontrar el \\0; si falta, siguen leyendo memoria ajena.",
"say": "Mira esta figura del tema. Las funciones de recorren la cadena hasta encontrar el \\0; si falta, siguen leyendo memoria ajena."
},
{
"t": "mapa",
"head": "Vectores y matrices: la memoria…",
"items": [
"Un vector int v[6] reserva 6 enteros contiguos, numerados de 0 a 5 .",
"Acceder a v[6] es un error (C no lo comprueba: lee o escribe memoria ajena).",
"Se recorre con un for ; el patrón fundamental es el de máximo : inicializar con…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un vector int v[6] reserva 6 enteros contiguos, numerados de 0 a 5. La segunda: acceder a v[6] es un error (C no lo comprueba: lee o escribe memoria ajena). Y la tercera: se recorre con un for; el patrón fundamental es el de máximo : inicializar con el primer elemento y comparar con el resto.",
"_head": "En pocas ideas",
"_items": [
"Un vector int v[6] reserva 6 enteros contiguos, numerados de 0 a 5 .",
"Acceder a v[6] es un error (C no lo comprueba: lee o escribe memoria ajena).",
"Se recorre con un for ; el patrón fundamental es el de máximo : inicializar con el primer…"
]
},
{
"t": "end",
"items": [
"Un vector int v[6] reserva 6 enteros contiguos, numerados de 0 a 5 .",
"Acceder a v[6] es un error (C no lo comprueba: lee o escribe memoria ajena).",
"Se recorre con un for ; el patrón fundamental es el de máximo : inicializar con el…"
],
"d": 7,
"say": "Repasemos. Un vector int v[6] reserva 6 enteros contiguos, numerados de 0 a 5. Acceder a v[6] es un error (C no lo comprueba: lee o escribe memoria ajena). Con esto ya tienes lo importante de vectores y matrices: la memoria como una fila de cajas."
}
]
},
{
"id": "t6-4",
"tema": "T6",
"title": "Vectores (arrays)",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Vectores (arrays)",
"sub": "Patrones: recorrer con for , sumar, buscar un máximo, buscar un valor, invertir, ordenar.",
"d": 6,
"cap": "Patrones: recorrer con for , sumar, buscar un máximo, buscar un valor, invertir, ordenar.",
"say": "Vamos con vectores (arrays). Patrones: recorrer con for, sumar, buscar un máximo, buscar un valor, invertir, ordenar."
},
{
"t": "img",
"src": "reels-img/t6-4.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un vector es una colección de elementos del mismo tipo en memoria contigua : int v[10]; .",
"Los índices van de 0 a n−1 .",
"C no comprueba los límites : v[10] en un vector de 10 escribe fuera y puede dañar otros datos…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un vector es una colección de elementos del mismo tipo en memoria contigua : int v[10];. Después, los índices van de 0 a n−1. Y por último, C no comprueba los límites : v[10] en un vector de 10 escribe fuera y puede dañar otros datos o romper el programa."
},
{
"t": "text",
"head": "Ordenar y buscar: lo que hay que entender",
"body": "Búsqueda secuencial: recorre uno a uno.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Búsqueda secuencial: recorre uno a uno. Coste proporcional a n. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Patrones: recorrer con for , sumar, buscar un máximo, buscar un valor, invertir…",
"Un vector es una colección de elementos del mismo tipo en memoria contigua : int v[10]…",
"Los índices van de 0 a n−1 ."
],
"d": 7,
"say": "Repasemos. Patrones: recorrer con for, sumar, buscar un máximo, buscar un valor, invertir, ordenar. Un vector es una colección de elementos del mismo tipo en memoria contigua : int v[10];. Con esto ya tienes lo importante de vectores (arrays)."
}
]
},
{
"id": "t6-5",
"tema": "T6",
"title": "Matrices y cadenas",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Matrices y cadenas",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con matrices y cadenas."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Matriz: vector de vectores, int a[3][4]; . Se recorre con dos bucles anidados (filas y…",
"Cadena: un vector de char que termina en '\\0' . Una cadena de n letras ocupa n+1 posiciones."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, matriz: vector de vectores, int a[3][4];. Se recorre con dos bucles anidados (filas y columnas). En memoria se guarda por filas. Y por último, cadena: un vector de char que termina en '\\0'. Una cadena de n letras ocupa n+1 posiciones."
},
{
"t": "text",
"head": "Cuidado",
"body": "Las cadenas no se comparan ni se copian con == o = . Usa strcmp , strcpy y strlen (de string.h ).",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Las cadenas no se comparan ni se copian con == o =. Usa strcmp, strcpy y strlen (de string.h )."
},
{
"t": "end",
"items": [
"Matriz: vector de vectores, int a[3][4]; . Se recorre con dos bucles anidados (filas y…",
"Cadena: un vector de char que termina en '\\0' . Una cadena de n letras ocupa n+1…"
],
"d": 7,
"say": "Repasemos. Matriz: vector de vectores, int a[3][4];. Se recorre con dos bucles anidados (filas y columnas). En memoria se guarda por filas. Cadena: un vector de char que termina en '\\0'. Una cadena de n letras ocupa n+1 posiciones. Con esto ya tienes lo importante de matrices y cadenas."
}
]
},
{
"id": "t6-7",
"tema": "T6",
"title": "Cómo se resuelve",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Dibuja el vector con sus índices antes de programar; marca qué índice recorre qué.",
"Para «buscar» devuelve 1/0 o la posición (−1 si no está) y usa bandera para cortar.",
"Para matrices decide si recorres por filas (i exterior) o por columnas (j exterior) según lo…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, dibuja el vector con sus índices antes de programar; marca qué índice recorre qué. Después, para «buscar» devuelve 1/0 o la posición (−1 si no está) y usa bandera para cortar. Y por último, para matrices decide si recorres por filas (i exterior) o por columnas (j exterior) según lo que acumules."
},
{
"t": "text",
"head": "Cuidado",
"body": "Índices fuera de rango (v[n]). Olvidar el '\\0' al construir cadenas a mano (añadeLetra del ahorcado: while(letras[i++]); deja i una posición más allá: error del enunciado). Comparar cadenas con == o copiarlas…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Índices fuera de rango (v[n]). Olvidar el '\\0' al construir cadenas a mano (añadeLetra del ahorcado: while(letras[i++]); deja i una posición más allá: error del enunciado)."
},
{
"t": "end",
"items": [
"Dibuja el vector con sus índices antes de programar; marca qué índice recorre qué.",
"Para «buscar» devuelve 1/0 o la posición (−1 si no está) y usa bandera para cortar.",
"Para matrices decide si recorres por filas (i exterior) o por columnas (j exterior)…"
],
"d": 7,
"say": "Repasemos. Dibuja el vector con sus índices antes de programar; marca qué índice recorre qué. Para «buscar» devuelve 1/0 o la posición (−1 si no está) y usa bandera para cortar. Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t7-1",
"tema": "T7",
"title": "Abstracción funcional: funciones, paso de…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Abstracción funcional: funciones, paso de parámetros…",
"sub": "Objetivo: Diseñar programas modulares a partir de un diagrama de estructura, declarar, definir e invocar funciones…",
"d": 6,
"cap": "Objetivo: Diseñar programas modulares a partir de un diagrama de estructura, declarar, definir e invocar funciones, pasar parámetros por valor y por…",
"say": "En un minuto, lo esencial de abstracción funcional: funciones, paso de parámetros, recursividad y punteros. Objetivo: Diseñar programas modulares a partir de un diagrama de estructura, declarar, definir e invocar funciones, pasar parámetros por valor y por referencia con punteros, usar recursividad y entender la memoria de un programa en ejecución. Abstracción funcional: diseño descendente; un problema se descompone en módulos (diagrama de estructura) que serán funciones: una función hace una sola tarea, alta cohesión, bajo acoplamiento."
},
{
"t": "img",
"src": "reels-img/t7-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen."
},
{
"t": "mapa",
"head": "Abstracción funcional…",
"items": [
"Objetivo: Diseñar programas modulares a partir de un diagrama de estructura…",
"Abstracción funcional: diseño descendente; un problema se descompone en módulos…",
"Función : bloque con nombre que acepta valores de entrada y produce…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: objetivo: Diseñar programas modulares a partir de un diagrama de estructura, declarar, definir e invocar funciones, pasar parámetros por valor y por referencia con punteros, usar recursividad y entender la memoria de un programa en ejecución. La segunda: abstracción funcional: diseño descendente; un problema se descompone en módulos (diagrama de estructura) que serán funciones: una función hace una sola tarea, alta cohesión, bajo acoplamiento. Y la tercera: función : bloque con nombre que acepta valores de entrada y produce (opcionalmente) un valor de salida; caja negra reutilizable; toda aplicación tiene main; bibliotecas (<math.h>, <stdio.h>).",
"_head": "En pocas ideas",
"_items": [
"Objetivo: Diseñar programas modulares a partir de un diagrama de estructura, declarar, definir…",
"Abstracción funcional: diseño descendente; un problema se descompone en módulos (diagrama de…",
"Función : bloque con nombre que acepta valores de entrada y produce (opcionalmente) un valor…"
]
},
{
"t": "end",
"items": [
"Objetivo: Diseñar programas modulares a partir de un diagrama de estructura, declarar…",
"Abstracción funcional: diseño descendente; un problema se descompone en módulos…",
"Función : bloque con nombre que acepta valores de entrada y produce (opcionalmente) un…"
],
"d": 7,
"say": "Repasemos. Abstracción funcional: diseño descendente; un problema se descompone en módulos (diagrama de estructura) que serán funciones: una función hace una sola tarea, alta cohesión, bajo acoplamiento. Función : bloque con nombre que acepta valores de entrada y produce (opcionalmente) un valor de salida; caja negra reutilizable; toda aplicación tiene main; bibliotecas (<math.h>, <stdio.h>). Con esto ya tienes lo importante de abstracción funcional: funciones, paso de parámetros, recursividad y punteros."
}
]
},
{
"id": "t7-2",
"tema": "T7",
"title": "Funciones: dividir para vencer",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Funciones: dividir para vencer",
"sub": "Una función tiene prototipo (cómo se llama y qué recibe), definición (qué hace) y llamadas .",
"d": 6,
"cap": "Una función tiene prototipo (cómo se llama y qué recibe), definición (qué hace) y llamadas .",
"say": "Vamos con funciones: dividir para vencer. Una función tiene prototipo (cómo se llama y qué recibe), definición (qué hace) y llamadas. Sirve para dar un nombre a un trozo de código, evitar repeticiones y poder probarlo por separado."
},
{
"t": "img",
"src": "reels-img/t7-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "fact(1) devuelve 1 (caso base); los marcos se van deshaciendo y cada uno multiplica: 2·1 = 2 y 3·2 = 6.",
"say": "Mira esta figura del tema. fact(1) devuelve 1 (caso base); los marcos se van deshaciendo y cada uno multiplica: 2·1 = 2 y 3·2 = 6."
},
{
"t": "mapa",
"head": "Funciones: dividir para vencer",
"items": [
"Una función tiene prototipo (cómo se llama y qué recibe), definición (qué hace)…",
"Sirve para dar un nombre a un trozo de código, evitar repeticiones y poder…",
"Si no devuelve nada, su tipo es void ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una función tiene prototipo (cómo se llama y qué recibe), definición (qué hace) y llamadas. La segunda: sirve para dar un nombre a un trozo de código, evitar repeticiones y poder probarlo por separado. Y la tercera: si no devuelve nada, su tipo es void.",
"_head": "En pocas ideas",
"_items": [
"Una función tiene prototipo (cómo se llama y qué recibe), definición (qué hace) y llamadas .",
"Sirve para dar un nombre a un trozo de código, evitar repeticiones y poder probarlo por…",
"Si no devuelve nada, su tipo es void ."
]
},
{
"t": "end",
"items": [
"Una función tiene prototipo (cómo se llama y qué recibe), definición (qué hace) y…",
"Sirve para dar un nombre a un trozo de código, evitar repeticiones y poder probarlo por…",
"Si no devuelve nada, su tipo es void ."
],
"d": 7,
"say": "Repasemos. Una función tiene prototipo (cómo se llama y qué recibe), definición (qué hace) y llamadas. Sirve para dar un nombre a un trozo de código, evitar repeticiones y poder probarlo por separado. Con esto ya tienes lo importante de funciones: dividir para vencer."
}
]
},
{
"id": "t7-3",
"tema": "T7",
"title": "Punteros y recursividad",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Punteros y recursividad",
"sub": "Un puntero es una variable que guarda una dirección . &x es «dirección de x»; *p es «lo que hay en la dirección p».",
"d": 6,
"cap": "Un puntero es una variable que guarda una dirección . &x es «dirección de x»; *p es «lo que hay en la dirección p».",
"say": "Vamos con punteros y recursividad. Un puntero es una variable que guarda una dirección. &x es «dirección de x»; *p es «lo que hay en la dirección p». Aritmética: p+1 apunta al siguiente elemento (avanza sizeof bytes)."
},
{
"t": "img",
"src": "reels-img/t7-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Escribir a través de p cambia la variable x porque p apunta a ella: tras *p = 9, x vale 9 aunque no la hayamos nombrado.",
"say": "Mira esta figura del tema. Escribir a través de p cambia la variable x porque p apunta a ella: tras *p = 9, x vale 9 aunque no la hayamos nombrado."
},
{
"t": "mapa",
"head": "Punteros y recursividad",
"items": [
"Un puntero es una variable que guarda una dirección . &x es «dirección de x»…",
"Aritmética: p+1 apunta al siguiente elemento (avanza sizeof bytes).",
"Una función es recursiva si se llama a sí misma."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un puntero es una variable que guarda una dirección. &x es «dirección de x»; *p es «lo que hay en la dirección p». La segunda: aritmética: p+1 apunta al siguiente elemento (avanza sizeof bytes). Y la tercera: una función es recursiva si se llama a sí misma.",
"_head": "En pocas ideas",
"_items": [
"Un puntero es una variable que guarda una dirección . &x es «dirección de x»; *p es «lo que…",
"Aritmética: p+1 apunta al siguiente elemento (avanza sizeof bytes).",
"Una función es recursiva si se llama a sí misma."
]
},
{
"t": "end",
"items": [
"Un puntero es una variable que guarda una dirección . &x es «dirección de x»; *p es «lo…",
"Aritmética: p+1 apunta al siguiente elemento (avanza sizeof bytes).",
"Una función es recursiva si se llama a sí misma."
],
"d": 7,
"say": "Repasemos. Un puntero es una variable que guarda una dirección. &x es «dirección de x»; *p es «lo que hay en la dirección p». Aritmética: p+1 apunta al siguiente elemento (avanza sizeof bytes). Con esto ya tienes lo importante de punteros y recursividad."
}
]
},
{
"id": "t7-5",
"tema": "T7",
"title": "Funciones: abstracción",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Funciones: abstracción",
"sub": "Una función es un trozo de programa con nombre , que recibe parámetros y devuelve un resultado .",
"d": 6,
"cap": "Se escribe una vez y se usa muchas.",
"say": "Vamos con funciones: abstracción. Una función es un trozo de programa con nombre, que recibe parámetros y devuelve un resultado. Se escribe una vez y se usa muchas."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Estructura: tipo nombre(parámetros) { ... return valor; } . Si no devuelve nada, el tipo es…",
"Prototipo: la declaración que se pone antes de main para poder llamarla.",
"Variables locales: existen solo dentro de la función. Globales: evítalas."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, estructura: tipo nombre(parámetros) {... return valor; }. Si no devuelve nada, el tipo es void. Después, prototipo: la declaración que se pone antes de main para poder llamarla. Y por último, variables locales: existen solo dentro de la función. Globales: evítalas."
},
{
"t": "text",
"head": "Paso de parámetros: por valor y por referencia",
"body": "Por valor (por defecto): la función recibe una copia .",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Por valor (por defecto): la función recibe una copia. Lo que haga con ella no afecta a la variable original. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Una función es un trozo de programa con nombre , que recibe parámetros y devuelve un…",
"Estructura: tipo nombre(parámetros) { ... return valor; } . Si no devuelve nada, el…",
"Prototipo: la declaración que se pone antes de main para poder llamarla."
],
"d": 7,
"say": "Repasemos. Una función es un trozo de programa con nombre, que recibe parámetros y devuelve un resultado. Estructura: tipo nombre(parámetros) {... return valor; }. Si no devuelve nada, el tipo es void. Con esto ya tienes lo importante de funciones: abstracción."
}
]
},
{
"id": "t7-6",
"tema": "T7",
"title": "Punteros",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Punteros",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con punteros."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"n!=\\begin{cases}1&n=0\\\\ n\\cdot(n-1)!&n>0\\end{cases}"
],
"alt": "n!=1 n=0 n·(n-1)! n>0",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que n!=1 n=0 n·(n-1)! n>0. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un puntero es una variable que guarda la dirección de otra: int *p = &x; .",
"*p es el valor al que apunta (desreferencia). &x es la dirección de x .",
"Aritmética: p+1 avanza un elemento (no un byte). Por eso v[i] equivale a *(v+i) ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un puntero es una variable que guarda la dirección de otra: int *p = &x;. Después, *p es el valor al que apunta (desreferencia). &x es la dirección de x. Y por último, aritmética: p+1 avanza un elemento (no un byte). Por eso v[i] equivale a *(v+i)."
},
{
"t": "text",
"head": "Recursividad",
"body": "Una función recursiva se llama a sí misma con un problema más pequeño .",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Una función recursiva se llama a sí misma con un problema más pequeño. Necesita un caso base que no llame a nadie (si no, nunca para). Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar un puntero sin inicializar o que apunta a memoria liberada causa errores graves. Inicialízalo siempre (a una dirección válida o a NULL ).",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar un puntero sin inicializar o que apunta a memoria liberada causa errores graves. Inicialízalo siempre (a una dirección válida o a NULL )."
},
{
"t": "end",
"items": [
"n!=1 n=0 n·(n-1)! n>0",
"Un puntero es una variable que guarda la dirección de otra: int *p = &x; .",
"*p es el valor al que apunta (desreferencia). &x es la dirección de x ."
],
"d": 7,
"say": "Repasemos. Un puntero es una variable que guarda la dirección de otra: int *p = &x;. *p es el valor al que apunta (desreferencia). &x es la dirección de x. Con esto ya tienes lo importante de punteros."
}
]
},
{
"id": "t7-8",
"tema": "T7",
"title": "Cómo se resuelve",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Del diagrama de estructura saca el prototipo: entradas → parámetros por valor; salidas →…",
"En la llamada pon & delante de las variables que la función debe rellenar (salvo vectores y…",
"Dentro de la función usa *p para leer/escribir el valor apuntado y p directamente en scanf.",
"Recursión: escribe primero el caso base y comprueba que cada llamada reduce el problema."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, del diagrama de estructura saca el prototipo: entradas → parámetros por valor; salidas → return si es una, punteros si son varias; vectores siempre por referencia. Después, en la llamada pon & delante de las variables que la función debe rellenar (salvo vectores y variables que ya sean punteros). Luego, dentro de la función usa *p para leer/escribir el valor apuntado y p directamente en scanf. Y por último, recursión: escribe primero el caso base y comprueba que cada llamada reduce el problema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar & en la llamada o poner & dentro de la función en scanf(\" %lf\", &r) cuando r ya es puntero. Devolver con return un valor que el diagrama pide por referencia (o al revés). Usar variables globales para…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar & en la llamada o poner & dentro de la función en scanf(\" %lf\", &r) cuando r ya es puntero. Devolver con return un valor que el diagrama pide por referencia (o al revés)."
},
{
"t": "end",
"items": [
"Del diagrama de estructura saca el prototipo: entradas → parámetros por valor; salidas…",
"En la llamada pon & delante de las variables que la función debe rellenar (salvo…",
"Dentro de la función usa *p para leer/escribir el valor apuntado y p directamente en…"
],
"d": 7,
"say": "Repasemos. Del diagrama de estructura saca el prototipo: entradas → parámetros por valor; salidas → return si es una, punteros si son varias; vectores siempre por referencia. En la llamada pon & delante de las variables que la función debe rellenar (salvo vectores y variables que ya sean punteros). Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t8-1",
"tema": "T8",
"title": "Conceptos básicos de sistemas operativos en 30 s",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Conceptos básicos de sistemas operativos en 30 s",
"sub": "Objetivo: Definir sistema operativo, describir la BIOS y el arranque, las funciones del SO y la gestión de procesos…",
"d": 6,
"cap": "Objetivo: Definir sistema operativo, describir la BIOS y el arranque, las funciones del SO y la gestión de procesos, memoria (virtual, localidad)…",
"say": "En un minuto, lo esencial de conceptos básicos de sistemas operativos. Objetivo: Definir sistema operativo, describir la BIOS y el arranque, las funciones del SO y la gestión de procesos, memoria (virtual, localidad), entrada/salida (interrupciones) y archivos. Windows, UNIX (multitarea y multiusuario), macOS (UNIX de Apple), Linux."
},
{
"t": "mapa",
"head": "Conceptos básicos de sistemas…",
"items": [
"Objetivo: Definir sistema operativo, describir la BIOS y el arranque, las…",
"Sistema operativo: programa que actúa como interfaz entre el usuario y el…",
"Windows, UNIX (multitarea y multiusuario), macOS (UNIX de Apple), Linux."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: objetivo: Definir sistema operativo, describir la BIOS y el arranque, las funciones del SO y la gestión de procesos, memoria (virtual, localidad), entrada/salida (interrupciones) y archivos. La segunda: sistema operativo: programa que actúa como interfaz entre el usuario y el hardware; conjunto de programas y datos que ayudan a crear y ejecutar otros programas; conjunto de programas que gestionan los recursos, optimizan su uso y resuelven conflictos (las tres definiciones son válidas). Y la tercera: windows, UNIX (multitarea y multiusuario), macOS (UNIX de Apple), Linux.",
"_head": "En pocas ideas",
"_items": [
"Objetivo: Definir sistema operativo, describir la BIOS y el arranque, las funciones del SO y…",
"Sistema operativo: programa que actúa como interfaz entre el usuario y el hardware; conjunto…",
"Windows, UNIX (multitarea y multiusuario), macOS (UNIX de Apple), Linux."
]
},
{
"t": "end",
"items": [
"Objetivo: Definir sistema operativo, describir la BIOS y el arranque, las funciones del…",
"Sistema operativo: programa que actúa como interfaz entre el usuario y el hardware…",
"Windows, UNIX (multitarea y multiusuario), macOS (UNIX de Apple), Linux."
],
"d": 7,
"say": "Repasemos. Objetivo: Definir sistema operativo, describir la BIOS y el arranque, las funciones del SO y la gestión de procesos, memoria (virtual, localidad), entrada/salida (interrupciones) y archivos. Windows, UNIX (multitarea y multiusuario), macOS (UNIX de Apple), Linux. Con esto ya tienes lo importante de conceptos básicos de sistemas operativos."
}
]
},
{
"id": "t8-2",
"tema": "T8",
"title": "Qué hace un sistema operativo",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Qué hace un sistema operativo",
"sub": "El sistema operativo es el software que reparte los recursos (CPU, memoria, disco, dispositivos) entre los programas y…",
"d": 6,
"cap": "El sistema operativo es el software que reparte los recursos (CPU, memoria, disco, dispositivos) entre los programas y ofrece una interfaz sencilla…",
"say": "Vamos con qué hace un sistema operativo. El sistema operativo es el software que reparte los recursos (CPU, memoria, disco, dispositivos) entre los programas y ofrece una interfaz sencilla al usuario. Sus funciones principales: gestión de procesos (qué programa usa la CPU y cuándo), gestión de memoria (dónde vive cada proceso), sistema de archivos (cómo se organizan los datos en disco) y E/S (controladores de dispositivos)."
},
{
"t": "img",
"src": "reels-img/t8-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Cada fichero se identifica por su ruta; la absoluta funciona desde cualquier sitio, la relativa depende de dónde estés.",
"say": "Mira esta figura del tema. Cada fichero se identifica por su ruta; la absoluta funciona desde cualquier sitio, la relativa depende de dónde estés."
},
{
"t": "mapa",
"head": "Qué hace un sistema operativo",
"items": [
"El sistema operativo es el software que reparte los recursos (CPU, memoria…",
"Sus funciones principales: gestión de procesos (qué programa usa la CPU y…",
"Un proceso es un programa en ejecución; puede estar listo , ejecutando o…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el sistema operativo es el software que reparte los recursos (CPU, memoria, disco, dispositivos) entre los programas y ofrece una interfaz sencilla al usuario. La segunda: sus funciones principales: gestión de procesos (qué programa usa la CPU y cuándo), gestión de memoria (dónde vive cada proceso), sistema de archivos (cómo se organizan los datos en disco) y E/S (controladores de dispositivos). Y la tercera: un proceso es un programa en ejecución; puede estar listo, ejecutando o bloqueado esperando una E/S.",
"_head": "En pocas ideas",
"_items": [
"El sistema operativo es el software que reparte los recursos (CPU, memoria, disco…",
"Sus funciones principales: gestión de procesos (qué programa usa la CPU y cuándo), gestión de…",
"Un proceso es un programa en ejecución; puede estar listo , ejecutando o bloqueado esperando…"
]
},
{
"t": "end",
"items": [
"El sistema operativo es el software que reparte los recursos (CPU, memoria, disco…",
"Sus funciones principales: gestión de procesos (qué programa usa la CPU y cuándo)…",
"Un proceso es un programa en ejecución; puede estar listo , ejecutando o bloqueado…"
],
"d": 7,
"say": "Repasemos. El sistema operativo es el software que reparte los recursos (CPU, memoria, disco, dispositivos) entre los programas y ofrece una interfaz sencilla al usuario. Un proceso es un programa en ejecución; puede estar listo, ejecutando o bloqueado esperando una E/S. Con esto ya tienes lo importante de qué hace un sistema operativo."
}
]
},
{
"id": "t8-3",
"tema": "T8",
"title": "Planificación, memoria virtual y permisos",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Planificación, memoria virtual y permisos",
"sub": "El planificador decide el orden de los procesos.",
"d": 6,
"cap": "El planificador decide el orden de los procesos.",
"say": "Vamos con planificación, memoria virtual y permisos. El planificador decide el orden de los procesos. FCFS (primero en llegar, primero en servirse) es simple pero injusto con los cortos; SJF (el más corto primero) minimiza el tiempo medio de espera; Round Robin da un turno ( quantum ) a cada uno por turnos."
},
{
"t": "mapa",
"head": "Planificación, memoria virtual…",
"items": [
"El planificador decide el orden de los procesos.",
"FCFS (primero en llegar, primero en servirse) es simple pero injusto con los…",
"Con paginación , la memoria se divide en páginas de tamaño fijo; una dirección…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el planificador decide el orden de los procesos. La segunda: FCFS (primero en llegar, primero en servirse) es simple pero injusto con los cortos; SJF (el más corto primero) minimiza el tiempo medio de espera; Round Robin da un turno ( quantum ) a cada uno por turnos. Y la tercera: con paginación, la memoria se divide en páginas de tamaño fijo; una dirección lógica se descompone en número de página y desplazamiento : página = dirección ÷ tamaño de página (cociente), desplazamiento = resto.",
"_head": "En pocas ideas",
"_items": [
"El planificador decide el orden de los procesos.",
"FCFS (primero en llegar, primero en servirse) es simple pero injusto con los cortos; SJF (el…",
"Con paginación , la memoria se divide en páginas de tamaño fijo; una dirección lógica se…"
]
},
{
"t": "end",
"items": [
"El planificador decide el orden de los procesos.",
"FCFS (primero en llegar, primero en servirse) es simple pero injusto con los cortos…",
"Con paginación , la memoria se divide en páginas de tamaño fijo; una dirección lógica…"
],
"d": 7,
"say": "Repasemos. El planificador decide el orden de los procesos. En sistemas tipo Unix, los permisos se dan para propietario, grupo y otros, con r=4, w=2, x=1: chmod 754 da rwxr-xr--. Con esto ya tienes lo importante de planificación, memoria virtual y permisos."
}
]
},
{
"id": "t8-5",
"tema": "T8",
"title": "Qué hace un sistema operativo",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Qué hace un sistema operativo",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con qué hace un sistema operativo."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Gestiona recursos: procesador, memoria, dispositivos.",
"Da una interfaz uniforme a los programas (llamadas al sistema) y al usuario (shell, gráfica).",
"Protege: un programa no puede leer la memoria de otro."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, gestiona recursos: procesador, memoria, dispositivos. Después, da una interfaz uniforme a los programas (llamadas al sistema) y al usuario (shell, gráfica). Y por último, protege: un programa no puede leer la memoria de otro."
},
{
"t": "end",
"items": [
"Gestiona recursos: procesador, memoria, dispositivos.",
"Da una interfaz uniforme a los programas (llamadas al sistema) y al usuario (shell…",
"Protege: un programa no puede leer la memoria de otro."
],
"d": 7,
"say": "Repasemos. Gestiona recursos: procesador, memoria, dispositivos. Da una interfaz uniforme a los programas (llamadas al sistema) y al usuario (shell, gráfica). Con esto ya tienes lo importante de qué hace un sistema operativo."
}
]
},
{
"id": "t8-6",
"tema": "T8",
"title": "Procesos y planificación",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Procesos y planificación",
"sub": "Algoritmos típicos: FCFS (por orden de llegada), SJF (el más corto primero, minimiza el tiempo medio de espera)…",
"d": 6,
"cap": "Algoritmos típicos: FCFS (por orden de llegada), SJF (el más corto primero, minimiza el tiempo medio de espera), Round-Robin (turnos de un quantum ).",
"say": "Vamos con procesos y planificación. Algoritmos típicos: FCFS (por orden de llegada), SJF (el más corto primero, minimiza el tiempo medio de espera), Round-Robin (turnos de un quantum )."
},
{
"t": "img",
"src": "reels-img/t8-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Un proceso alterna entre listo y ejecución según el planificador, y se bloquea cuando espera una operación de entrada/salida.",
"say": "Mira esta figura del tema. Un proceso alterna entre listo y ejecución según el planificador, y se bloquea cuando espera una operación de entrada/salida."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un proceso es un programa en ejecución, con su memoria y su estado (listo, ejecutando…",
"El planificador decide cuál usa la CPU. La conmutación es tan rápida que parece que todos se…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un proceso es un programa en ejecución, con su memoria y su estado (listo, ejecutando, bloqueado). Y por último, el planificador decide cuál usa la CPU. La conmutación es tan rápida que parece que todos se ejecutan a la vez ( multitarea )."
},
{
"t": "text",
"head": "Calcular tiempos de espera: el método",
"body": "Dibuja el diagrama de Gantt con el orden de ejecución.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Dibuja el diagrama de Gantt con el orden de ejecución. Tiempo de retorno = fin − llegada. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Algoritmos típicos: FCFS (por orden de llegada), SJF (el más corto primero, minimiza el…",
"Un proceso es un programa en ejecución, con su memoria y su estado (listo, ejecutando…",
"El planificador decide cuál usa la CPU. La conmutación es tan rápida que parece que…"
],
"d": 7,
"say": "Repasemos. Algoritmos típicos: FCFS (por orden de llegada), SJF (el más corto primero, minimiza el tiempo medio de espera), Round-Robin (turnos de un quantum ). Un proceso es un programa en ejecución, con su memoria y su estado (listo, ejecutando, bloqueado). Con esto ya tienes lo importante de procesos y planificación."
}
]
},
{
"id": "t8-7",
"tema": "T8",
"title": "Memoria y archivos",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Memoria y archivos",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con memoria y archivos."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Memoria virtual: cada proceso cree tener un espacio de direcciones propio, y el sistema lo…",
"Sistema de archivos: árbol de directorios, con rutas absolutas y relativas y permisos…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, memoria virtual: cada proceso cree tener un espacio de direcciones propio, y el sistema lo reparte en páginas que pueden estar en RAM o en disco. Y por último, sistema de archivos: árbol de directorios, con rutas absolutas y relativas y permisos (lectura, escritura, ejecución) para propietario, grupo y otros."
},
{
"t": "end",
"items": [
"Memoria virtual: cada proceso cree tener un espacio de direcciones propio, y el sistema…",
"Sistema de archivos: árbol de directorios, con rutas absolutas y relativas y permisos…"
],
"d": 7,
"say": "Repasemos. Memoria virtual: cada proceso cree tener un espacio de direcciones propio, y el sistema lo reparte en páginas que pueden estar en RAM o en disco. Sistema de archivos: árbol de directorios, con rutas absolutas y relativas y permisos (lectura, escritura, ejecución) para propietario, grupo y otros. Con esto ya tienes lo importante de memoria y archivos."
}
]
},
{
"id": "t8-9",
"tema": "T8",
"title": "Cómo se resuelve",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para las preguntas de teoría responde con: definición + lista de funciones/elementos + ejemplo.",
"En el test distingue qué hace la BIOS (arranque, configuración) y qué hace el SO (recursos…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, para las preguntas de teoría responde con: definición + lista de funciones/elementos + ejemplo. Y por último, en el test distingue qué hace la BIOS (arranque, configuración) y qué hace el SO (recursos, conflictos, archivos)."
},
{
"t": "text",
"head": "Cuidado",
"body": "Atribuir a la BIOS la gestión de periféricos. Decir que la memoria virtual es más rápida que la RAM. Confundir proceso (programa en ejecución) con programa (archivo).",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Atribuir a la BIOS la gestión de periféricos. Decir que la memoria virtual es más rápida que la RAM."
},
{
"t": "end",
"items": [
"Para las preguntas de teoría responde con: definición + lista de funciones/elementos +…",
"En el test distingue qué hace la BIOS (arranque, configuración) y qué hace el SO…"
],
"d": 7,
"say": "Repasemos. Para las preguntas de teoría responde con: definición + lista de funciones/elementos + ejemplo. En el test distingue qué hace la BIOS (arranque, configuración) y qué hace el SO (recursos, conflictos, archivos). Con esto ya tienes lo importante de cómo se resuelve."
}
]
},
{
"id": "t8-10",
"tema": "T8",
"title": "Problema tipo",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Problema tipo",
"sub": "Enunciado (Test de examen) «¿Cuáles son problemas de interacción del SO con los dispositivos? a) diferencia de…",
"d": 6,
"cap": "Enunciado (Test de examen) «¿Cuáles son problemas de interacción del SO con los dispositivos? a) diferencia de velocidad CPU-periférico, b)…",
"say": "Vamos con problema tipo. Enunciado (Test de examen) «¿Cuáles son problemas de interacción del SO con los dispositivos? a) diferencia de velocidad CPU-periférico, b) sincronización entre procesos concurrentes, c) disparidad de características, d) todas.» «¿Qué ventaja tiene la segmentación frente a la paginación?» «¿Cuál NO es función de la BIOS?» ✓ Ver solución paso a paso d (las tres son los problemas que enumeran los apuntes). Segmentación: reduce la fragmentación interna."
},
{
"t": "img",
"src": "reels-img/t8-10.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen."
},
{
"t": "mapa",
"head": "Problema tipo",
"items": [
"Enunciado (Test de examen) «¿Cuáles son problemas de interacción del SO con los…",
"Segmentación: reduce la fragmentación interna .",
"BIOS: la que NO es suya es resolver conflictos de acceso de los programas a los…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: enunciado (Test de examen) «¿Cuáles son problemas de interacción del SO con los dispositivos? a) diferencia de velocidad CPU-periférico, b) sincronización entre procesos concurrentes, c) disparidad de características, d) todas.» «¿Qué ventaja tiene la segmentación frente a la paginación?» «¿Cuál NO es función de la BIOS?» ✓ Ver solución paso a paso d (las tres son los problemas que enumeran los apuntes). La segunda: segmentación: reduce la fragmentación interna. Y la tercera: BIOS: la que NO es suya es resolver conflictos de acceso de los programas a los periféricos (función del SO).",
"_head": "En pocas ideas",
"_items": [
"Enunciado (Test de examen) «¿Cuáles son problemas de interacción del SO con los dispositivos?…",
"Segmentación: reduce la fragmentación interna .",
"BIOS: la que NO es suya es resolver conflictos de acceso de los programas a los periféricos…"
]
},
{
"t": "end",
"items": [
"Enunciado (Test de examen) «¿Cuáles son problemas de interacción del SO con los…",
"Segmentación: reduce la fragmentación interna .",
"BIOS: la que NO es suya es resolver conflictos de acceso de los programas a los…"
],
"d": 7,
"say": "Repasemos. Segmentación: reduce la fragmentación interna. BIOS: la que NO es suya es resolver conflictos de acceso de los programas a los periféricos (función del SO). Con esto ya tienes lo importante de problema tipo."
}
]
},
{
"id": "t9-1",
"tema": "T9",
"title": "Bases de datos relacionales y SQL en 30 s",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Bases de datos relacionales y SQL en 30 s",
"sub": "Objetivo: Explicar qué es una base de datos y un SGBD, los niveles de abstracción, los modelos de datos, el diagrama…",
"d": 6,
"cap": "Objetivo: Explicar qué es una base de datos y un SGBD, los niveles de abstracción, los modelos de datos, el diagrama entidad-relación y su paso a…",
"say": "En un minuto, lo esencial de bases de datos relacionales y SQL. Objetivo: Explicar qué es una base de datos y un SGBD, los niveles de abstracción, los modelos de datos, el diagrama entidad-relación y su paso a tablas, claves primarias y ajenas con integridad referencial, y escribir consultas SQL (SELECT, JOIN, subconsultas, agregados) en SQLite. Base de datos: colección estructurada de datos que refleja objetos, relaciones y restricciones de una parcela del mundo real."
},
{
"t": "img",
"src": "reels-img/t9-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Alumno 1 aparece dos veces en Matrícula: una fila de alumno y varias de matrícula. La FK garantiza que todo id_al exista en Alumno.",
"say": "Mira esta figura del tema. Alumno 1 aparece dos veces en Matrícula: una fila de alumno y varias de matrícula. La FK garantiza que todo id_al exista en Alumno."
},
{
"t": "mapa",
"head": "Bases de datos relacionales y…",
"items": [
"Objetivo: Explicar qué es una base de datos y un SGBD, los niveles de…",
"Base de datos: colección estructurada de datos que refleja objetos, relaciones…",
"SGBD : software de propósito general para crear y manipular BD (MySQL, Oracle…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: objetivo: Explicar qué es una base de datos y un SGBD, los niveles de abstracción, los modelos de datos, el diagrama entidad-relación y su paso a tablas, claves primarias y ajenas con integridad referencial, y escribir consultas SQL (SELECT, JOIN, subconsultas, agregados) en SQLite. La segunda: base de datos: colección estructurada de datos que refleja objetos, relaciones y restricciones de una parcela del mundo real. Y la tercera: SGBD : software de propósito general para crear y manipular BD (MySQL, Oracle, PostgreSQL, SQL Server, SQLite en prácticas).",
"_head": "En pocas ideas",
"_items": [
"Objetivo: Explicar qué es una base de datos y un SGBD, los niveles de abstracción, los modelos…",
"Base de datos: colección estructurada de datos que refleja objetos, relaciones y restricciones…",
"SGBD : software de propósito general para crear y manipular BD (MySQL, Oracle, PostgreSQL, SQL…"
]
},
{
"t": "end",
"items": [
"Objetivo: Explicar qué es una base de datos y un SGBD, los niveles de abstracción, los…",
"Base de datos: colección estructurada de datos que refleja objetos, relaciones y…",
"SGBD : software de propósito general para crear y manipular BD (MySQL, Oracle…"
],
"d": 7,
"say": "Repasemos. Base de datos: colección estructurada de datos que refleja objetos, relaciones y restricciones de una parcela del mundo real. SGBD : software de propósito general para crear y manipular BD (MySQL, Oracle, PostgreSQL, SQL Server, SQLite en prácticas). Con esto ya tienes lo importante de bases de datos relacionales y SQL."
}
]
},
{
"id": "t9-2",
"tema": "T9",
"title": "Pensar en tablas: modelo relacional",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Pensar en tablas: modelo relacional",
"sub": "Una base de datos relacional guarda la información en tablas (filas = registros, columnas = atributos).",
"d": 6,
"cap": "Una base de datos relacional guarda la información en tablas (filas = registros, columnas = atributos).",
"say": "Vamos con pensar en tablas: modelo relacional. Una base de datos relacional guarda la información en tablas (filas = registros, columnas = atributos). La clave primaria identifica cada fila sin repeticiones; una clave foránea es un atributo que apunta a la clave primaria de otra tabla y expresa la relación entre ambas (un puerto lo gana un ciclista)."
},
{
"t": "mapa",
"head": "Pensar en tablas: modelo…",
"items": [
"Una base de datos relacional guarda la información en tablas (filas =…",
"La clave primaria identifica cada fila sin repeticiones; una clave foránea es…",
"La integridad referencial impide referenciar filas que no existen; al borrar el…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una base de datos relacional guarda la información en tablas (filas = registros, columnas = atributos). La segunda: la clave primaria identifica cada fila sin repeticiones; una clave foránea es un atributo que apunta a la clave primaria de otra tabla y expresa la relación entre ambas (un puerto lo gana un ciclista). Y la tercera: la integridad referencial impide referenciar filas que no existen; al borrar el padre, la regla puede ser CASCADE (borra hijos) o NO ACTION (lo prohíbe si hay hijos).",
"_head": "En pocas ideas",
"_items": [
"Una base de datos relacional guarda la información en tablas (filas = registros, columnas =…",
"La clave primaria identifica cada fila sin repeticiones; una clave foránea es un atributo que…",
"La integridad referencial impide referenciar filas que no existen; al borrar el padre, la…"
]
},
{
"t": "end",
"items": [
"Una base de datos relacional guarda la información en tablas (filas = registros…",
"La clave primaria identifica cada fila sin repeticiones; una clave foránea es un…",
"La integridad referencial impide referenciar filas que no existen; al borrar el padre…"
],
"d": 7,
"say": "Repasemos. Una base de datos relacional guarda la información en tablas (filas = registros, columnas = atributos). La integridad referencial impide referenciar filas que no existen; al borrar el padre, la regla puede ser CASCADE (borra hijos) o NO ACTION (lo prohíbe si hay hijos). Con esto ya tienes lo importante de pensar en tablas: modelo relacional."
}
]
},
{
"id": "t9-3",
"tema": "T9",
"title": "SELECT: el patrón en cinco cláusulas",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "SELECT: el patrón en cinco cláusulas",
"sub": "Casi toda consulta de examen sigue el esqueleto SELECT columnas FROM tablas WHERE condiciones GROUP BY agrupación…",
"d": 6,
"cap": "Casi toda consulta de examen sigue el esqueleto SELECT columnas FROM tablas WHERE condiciones GROUP BY agrupación HAVING condición de grupo.",
"say": "Vamos con SELECT: el patrón en cinco cláusulas. Casi toda consulta de examen sigue el esqueleto SELECT columnas FROM tablas WHERE condiciones GROUP BY agrupación HAVING condición de grupo. Dos tablas en el FROM se enlazan con una condición del WHERE sobre la clave foránea ( join ); sin ella sale el producto cartesiano."
},
{
"t": "img",
"src": "reels-img/t9-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y lee el recuadro: la figura ejecuta lo mismo que tú trazarías a mano en el examen."
},
{
"t": "mapa",
"head": "SELECT: el patrón en cinco…",
"items": [
"Casi toda consulta de examen sigue el esqueleto SELECT columnas FROM tablas…",
"Dos tablas en el FROM se enlazan con una condición del WHERE sobre la clave…",
"Subconsultas: para comparar con agregados ( > (SELECT AVG(…)) ) y para negación…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: casi toda consulta de examen sigue el esqueleto SELECT columnas FROM tablas WHERE condiciones GROUP BY agrupación HAVING condición de grupo. La segunda: dos tablas en el FROM se enlazan con una condición del WHERE sobre la clave foránea ( join ); sin ella sale el producto cartesiano. Y la tercera: subconsultas: para comparar con agregados ( > (SELECT AVG(…)) ) y para negación ( NOT IN ).",
"_head": "En pocas ideas",
"_items": [
"Casi toda consulta de examen sigue el esqueleto SELECT columnas FROM tablas WHERE condiciones…",
"Dos tablas en el FROM se enlazan con una condición del WHERE sobre la clave foránea ( join )…",
"Subconsultas: para comparar con agregados ( > (SELECT AVG(…)) ) y para negación ( NOT IN )."
]
},
{
"t": "end",
"items": [
"Casi toda consulta de examen sigue el esqueleto SELECT columnas FROM tablas WHERE…",
"Dos tablas en el FROM se enlazan con una condición del WHERE sobre la clave foránea (…",
"Subconsultas: para comparar con agregados ( > (SELECT AVG(…)) ) y para negación ( NOT…"
],
"d": 7,
"say": "Repasemos. Casi toda consulta de examen sigue el esqueleto SELECT columnas FROM tablas WHERE condiciones GROUP BY agrupación HAVING condición de grupo. Dos tablas en el FROM se enlazan con una condición del WHERE sobre la clave foránea ( join ); sin ella sale el producto cartesiano. Con esto ya tienes lo importante de SELECT: el patrón en cinco cláusulas."
}
]
},
{
"id": "t9-5",
"tema": "T9",
"title": "El modelo relacional",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "El modelo relacional",
"sub": "Relaciones entre entidades: 1:N (un cliente, muchos pedidos) se resuelve con una clave foránea en el lado «N»; N:M…",
"d": 6,
"cap": "Relaciones entre entidades: 1:N (un cliente, muchos pedidos) se resuelve con una clave foránea en el lado «N»; N:M exige una tabla intermedia .",
"say": "Vamos con el modelo relacional. Relaciones entre entidades: 1:N (un cliente, muchos pedidos) se resuelve con una clave foránea en el lado «N»; N:M exige una tabla intermedia."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Los datos se organizan en tablas (relaciones): filas = registros, columnas = atributos.",
"Clave primaria: identifica cada fila, sin repetirse ni ser nula.",
"Clave foránea: atributo que apunta a la clave primaria de otra tabla; así se relacionan."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, los datos se organizan en tablas (relaciones): filas = registros, columnas = atributos. Después, clave primaria: identifica cada fila, sin repetirse ni ser nula. Y por último, clave foránea: atributo que apunta a la clave primaria de otra tabla; así se relacionan."
},
{
"t": "end",
"items": [
"Relaciones entre entidades: 1:N (un cliente, muchos pedidos) se resuelve con una clave…",
"Los datos se organizan en tablas (relaciones): filas = registros, columnas = atributos.",
"Clave primaria: identifica cada fila, sin repetirse ni ser nula."
],
"d": 7,
"say": "Repasemos. Relaciones entre entidades: 1:N (un cliente, muchos pedidos) se resuelve con una clave foránea en el lado «N»; N:M exige una tabla intermedia. Los datos se organizan en tablas (relaciones): filas = registros, columnas = atributos. Con esto ya tienes lo importante de el modelo relacional."
}
]
},
{
"id": "t9-6",
"tema": "T9",
"title": "SQL: las consultas, en el orden en que se…",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "SQL: las consultas, en el orden en que se piensan",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con SQL: las consultas, en el orden en que se piensan."
},
{
"t": "img",
"src": "reels-img/t9-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Se filtran las filas con WHERE y se proyectan las columnas con SELECT; el orden en que se escribe no es el orden en que se evalúa (primero FROM…",
"say": "Mira esta figura del tema. Se filtran las filas con WHERE y se proyectan las columnas con SELECT; el orden en que se escribe no es el orden en que se evalúa (primero FROM, luego WHERE)."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"FROM : de qué tabla(s) (y JOIN para unirlas).",
"WHERE : qué filas se quedan.",
"GROUP BY : agrupar, con funciones como COUNT , SUM , AVG , MAX , MIN .",
"HAVING : filtrar los grupos ."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, FROM : de qué tabla(s) (y JOIN para unirlas). Después, WHERE : qué filas se quedan. Luego, GROUP BY : agrupar, con funciones como COUNT, SUM, AVG, MAX, MIN. Y por último, HAVING : filtrar los grupos."
},
{
"t": "text",
"head": "JOIN: unir tablas",
"body": "INNER JOIN : solo las filas que tienen pareja en ambas tablas.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? INNER JOIN : solo las filas que tienen pareja en ambas tablas. LEFT JOIN : todas las de la izquierda, con NULL si no hay pareja. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "WHERE filtra filas antes de agrupar ; HAVING filtra grupos después . No se pueden usar funciones de agregación en WHERE .",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. WHERE filtra filas antes de agrupar; HAVING filtra grupos después. No se pueden usar funciones de agregación en WHERE."
},
{
"t": "end",
"items": [
"FROM : de qué tabla(s) (y JOIN para unirlas).",
"WHERE : qué filas se quedan.",
"GROUP BY : agrupar, con funciones como COUNT , SUM , AVG , MAX , MIN ."
],
"d": 7,
"say": "Repasemos. FROM : de qué tabla(s) (y JOIN para unirlas). WHERE : qué filas se quedan. Con esto ya tienes lo importante de SQL: las consultas, en el orden en que se piensan."
}
]
},
{
"id": "t9-7",
"tema": "T9",
"title": "Normalización",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Normalización",
"sub": "Organizar las tablas para no repetir datos y evitar anomalías al insertar, borrar o modificar.",
"d": 6,
"cap": "Organizar las tablas para no repetir datos y evitar anomalías al insertar, borrar o modificar.",
"say": "Vamos con normalización. Organizar las tablas para no repetir datos y evitar anomalías al insertar, borrar o modificar."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"1FN: valores atómicos (sin listas dentro de una celda).",
"2FN: todo atributo depende de toda la clave.",
"3FN: ningún atributo depende de otro atributo que no sea clave."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, 1FN: valores atómicos (sin listas dentro de una celda). Después, 2FN: todo atributo depende de toda la clave. Y por último, 3FN: ningún atributo depende de otro atributo que no sea clave."
},
{
"t": "end",
"items": [
"Organizar las tablas para no repetir datos y evitar anomalías al insertar, borrar o…",
"1FN: valores atómicos (sin listas dentro de una celda).",
"2FN: todo atributo depende de toda la clave."
],
"d": 7,
"say": "Repasemos. Organizar las tablas para no repetir datos y evitar anomalías al insertar, borrar o modificar. 1FN: valores atómicos (sin listas dentro de una celda). Con esto ya tienes lo importante de normalización."
}
]
},
{
"id": "t9-9",
"tema": "T9",
"title": "Cómo se resuelve",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Cómo se resuelve",
"sub": "",
"d": 6,
"cap": "",
"say": "Vamos con cómo se resuelve."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Identifica las tablas que contienen los datos pedidos y únelas por las claves ajenas (una…",
"«que no tienen» ⇒ NOT IN / NOT EXISTS; «el más/menos» ⇒ subconsulta con MAX/MIN o comparación…",
"Integridad: para cada clave ajena mira la cláusula ON DELETE/ON UPDATE y razona tabla por…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, identifica las tablas que contienen los datos pedidos y únelas por las claves ajenas (una condición de igualdad por cada enlace). Después, «que no tienen» ⇒ NOT IN / NOT EXISTS; «el más/menos» ⇒ subconsulta con MAX/MIN o comparación con AVG; «cuántos por cada» ⇒ GROUP BY. Y por último, integridad: para cada clave ajena mira la cláusula ON DELETE/ON UPDATE y razona tabla por tabla qué se borra, se propaga o se impide."
},
{
"t": "text",
"head": "Cuidado",
"body": "Escribir SELECT * WHERE … FROM (el orden es SELECT FROM WHERE). Olvidar la condición de join (producto cartesiano). Usar un agregado en WHERE en vez de en HAVING o en una subconsulta. Decir que la clave…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Escribir SELECT * WHERE …. FROM (el orden es SELECT FROM WHERE)."
},
{
"t": "end",
"items": [
"Identifica las tablas que contienen los datos pedidos y únelas por las claves ajenas…",
"«que no tienen» ⇒ NOT IN / NOT EXISTS; «el más/menos» ⇒ subconsulta con MAX/MIN o…",
"Integridad: para cada clave ajena mira la cláusula ON DELETE/ON UPDATE y razona tabla…"
],
"d": 7,
"say": "Repasemos. Identifica las tablas que contienen los datos pedidos y únelas por las claves ajenas (una condición de igualdad por cada enlace). «que no tienen» ⇒ NOT IN / NOT EXISTS; «el más/menos» ⇒ subconsulta con MAX/MIN o comparación con AVG; «cuántos por cada» ⇒ GROUP BY. Con esto ya tienes lo importante de cómo se resuelve."
}
]
}
];
