$('.gallery-images img.visible').elevateZoom({
  zoomType : 'lens',
  lensShape : 'round',
  lensSize : 200
});

$('.thumb-link').on('click', function(event){
  event.preventDefault();
  
  $('.gallery-images img.visible').removeData('elevateZoom');
  
  var currentImage = $(this).data('imageIndex');
  $('.product-image').removeClass('visible');
  $('.product-image#image-' + currentImage).addClass('visible');
  
  $('.gallery-images img.visible').elevateZoom({
    zoomType : 'lens',
    lensShape : 'round',
    lensSize : 200
  });
});