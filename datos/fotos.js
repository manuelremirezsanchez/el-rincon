/* El Rincón — fotos de fondo del inicio (estilo Ilustrado).
   Cada día sale una distinta. Solo fotos que se puedan usar gratis (Unsplash, Pexels o propias).
   Para añadir una: guardar la foto en img/fondo/ y escribir una línea como esta:
   {f:'img/fondo/albarracin.jpg', lugar:'Albarracín (Teruel)', autor:'Nombre del fotógrafo', web:'Unsplash'}
   Si la lista está vacía, sale el dibujo de las casitas como siempre. */
window.RINCON=window.RINCON||{};
RINCON.fotosInicio=[
  {f:'img/fondo/calpe.jpg', lugar:'Calpe (Alicante)', web:'Unsplash'},
  {f:'img/fondo/cadaques.jpg', lugar:'Cadaqués (Girona)', web:'Unsplash'},
  {f:'img/fondo/valencia.jpg', lugar:'Valencia', web:'Unsplash'},
  {f:'img/fondo/andalucia.jpg', lugar:'Andalucía', web:'Unsplash'},
  {f:'img/fondo/valencia-calle.jpg', lugar:'Valencia', web:'Unsplash'}
];
/* Foto de la pantalla de bienvenida (la primera vez) */
RINCON.fotoBienvenida={f:'img/fondo/manos.jpg', web:'Unsplash'};
