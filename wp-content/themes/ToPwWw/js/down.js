$(document).ready(function(){
   $(".show-more").click(function(){
     $(this).find(".more").first().slideDown()
     $(this).find("span").first().css({"display":"none"})
})
});