(function($){
	$('.button-share-insken').on('click', function(event){
		 event.stopPropagation();
		$(this).toggleClass('active');
	});

	$('.artikel-grid').on('click', '.button-share-insken', function(event){
		 event.stopPropagation();
		$(this).toggleClass('active');
	});

	$('body').click(function(evt){
		$('.button-share-insken').removeClass('active');
	});

	if($('.sticky-tab-menu .eltdf-tabs-nav').length) {
		var tab_distance = $('.sticky-tab-menu .eltdf-tabs-nav').position().top + $('.sticky-tab-menu .eltdf-tabs-nav').offset().top + $('.sticky-tab-menu .eltdf-tabs-nav').outerHeight(true);
		// console.log(tab_distance);
		var $tab_window = $(window);

		$tab_window.scroll(function() {
		    if ( $tab_window.scrollTop() >= tab_distance ) {
		        // Your div has reached the top
		        $('.sticky-tab-menu .eltdf-tabs').addClass('sticky');
		    } else {
		    	$('.sticky-tab-menu .eltdf-tabs').removeClass('sticky');
		    }
		});
	}

	if($('.sticky-tab-menu .vc_tta-container').length) {
		var tab_distance2 = $('.sticky-tab-menu .vc_tta-tabs-container').position().top + $('.sticky-tab-menu .vc_tta-tabs-container').offset().top + $('.sticky-tab-menu .vc_tta-tabs-container').outerHeight(true);

		var $tab_window2 = $(window);

		$tab_window2.scroll(function() {
		    if ( $tab_window2.scrollTop() >= tab_distance2 ) {
		        // Your div has reached the top
		        $('.sticky-tab-menu .vc_tta-tabs-container').addClass('sticky');
		    } else {
		    	$('.sticky-tab-menu .vc_tta-tabs-container').removeClass('sticky');
		    }
		});
	}
	// use for page - DNA Marketplace
	$('.page-id-10535').addClass('fixedmymenu');

	if($('.fixedmymenu .sticky-tab-menu .vc_tta-container').length) {
		var tab_distance3 = $('.fixedmymenu .sticky-tab-menu .vc_tta-tabs-container').position().top + $('.fixedmymenu .sticky-tab-menu .vc_tta-tabs-container').offset().top + $('.fixedmymenu .sticky-tab-menu .vc_tta-tabs-container').outerHeight(true);

		var $tab_window3 = $(window);

		$tab_window3.scroll(function() {
		    if ( $tab_window3.scrollTop() >= tab_distance3 ) {
		        // Your div has reached the top
		        $('.fixedmymenu .sticky-tab-menu .vc_tta-tabs-container').addClass('sticky');
		        $('.fixedmymenu .directory_tab.dna-tab').addClass('stickych');
		    } else {
		    	$('.fixedmymenu .sticky-tab-menu .vc_tta-tabs-container').removeClass('sticky');
		    	$('.fixedmymenu .directory_tab.dna-tab').removeClass('stickych');
		    }
		});
	}
	
	jQuery(document).ready(function($) {
		// We only need to listen to the main button wrapper
		$(document).on('click', '.eltdf-fullscreen-menu-opener', function(e) {
			e.preventDefault();
			
			if ($(this).hasClass('eltdf-fm-opened')) {
				// This toggles the class on the body (controls the icon swapping)
				$('body').addClass('eltdf-fullscreen-menu-opened');
				// This toggles the actual menu content visibility
				$('.eltdf-fullscreen-menu-holder-outer').addClass('eltdf-active');
			} else {
				// This toggles the class on the body (controls the icon swapping)
				$('body').removeClass('eltdf-fullscreen-menu-opened');
				// This toggles the actual menu content visibility
				$('.eltdf-fullscreen-menu-holder-outer').removeClass('eltdf-active');
			}
		});
	});

	


})(jQuery);
