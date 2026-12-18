<script type="text/javascript">
  $(document).ready(function() {
    $('a[href^="#"]').click(function () { 
      var elementClick = $(this).attr("href");
      var destination = $(elementClick).offset().top;
      $('html,body').animate( { scrollTop: destination }, 1100 );
      return false;
    });
  });
</script>