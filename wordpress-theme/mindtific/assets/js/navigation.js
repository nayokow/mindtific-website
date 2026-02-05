/**
 * Mindtific Theme - Navigation Script
 *
 * Handles mobile menu toggle, scroll behavior, and keyboard accessibility.
 *
 * @package Mindtific
 * @since 1.0.0
 */

( function() {
    'use strict';

    const toggle = document.getElementById( 'mobile-menu-toggle' );
    const menu = document.getElementById( 'mobile-menu' );

    if ( ! toggle || ! menu ) {
        return;
    }

    /**
     * Toggle mobile menu open/closed
     */
    function toggleMenu() {
        const isOpen = toggle.getAttribute( 'aria-expanded' ) === 'true';

        if ( isOpen ) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    /**
     * Open the mobile menu
     */
    function openMenu() {
        toggle.setAttribute( 'aria-expanded', 'true' );
        menu.classList.add( 'is-open' );
        document.body.style.overflow = 'hidden';

        // Focus the first link
        const firstLink = menu.querySelector( 'a' );
        if ( firstLink ) {
            setTimeout( function() {
                firstLink.focus();
            }, 100 );
        }
    }

    /**
     * Close the mobile menu
     */
    function closeMenu() {
        toggle.setAttribute( 'aria-expanded', 'false' );
        menu.classList.remove( 'is-open' );
        document.body.style.overflow = '';
        toggle.focus();
    }

    // Toggle click handler
    toggle.addEventListener( 'click', toggleMenu );

    // Close on Escape key
    document.addEventListener( 'keydown', function( event ) {
        if ( event.key === 'Escape' && menu.classList.contains( 'is-open' ) ) {
            closeMenu();
        }
    } );

    // Close when clicking on a menu link
    const menuLinks = menu.querySelectorAll( 'a' );
    menuLinks.forEach( function( link ) {
        link.addEventListener( 'click', function() {
            closeMenu();
        } );
    } );

    // Close menu on window resize (if switching to desktop)
    let resizeTimer;
    window.addEventListener( 'resize', function() {
        clearTimeout( resizeTimer );
        resizeTimer = setTimeout( function() {
            if ( window.innerWidth >= 768 && menu.classList.contains( 'is-open' ) ) {
                closeMenu();
            }
        }, 150 );
    } );

    /**
     * Trap focus within mobile menu when open
     */
    menu.addEventListener( 'keydown', function( event ) {
        if ( event.key !== 'Tab' ) {
            return;
        }

        const focusableElements = menu.querySelectorAll( 'a, button, input, [tabindex]:not([tabindex="-1"])' );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[ focusableElements.length - 1 ];

        if ( event.shiftKey ) {
            if ( document.activeElement === firstElement ) {
                event.preventDefault();
                lastElement.focus();
            }
        } else {
            if ( document.activeElement === lastElement ) {
                event.preventDefault();
                firstElement.focus();
            }
        }
    } );

    /**
     * Navbar scroll shadow enhancement
     */
    const navbar = document.querySelector( '.navbar' );
    if ( navbar ) {
        let ticking = false;

        window.addEventListener( 'scroll', function() {
            if ( ! ticking ) {
                window.requestAnimationFrame( function() {
                    if ( window.scrollY > 10 ) {
                        navbar.classList.add( 'navbar--scrolled' );
                    } else {
                        navbar.classList.remove( 'navbar--scrolled' );
                    }
                    ticking = false;
                } );
                ticking = true;
            }
        } );
    }

} )();
