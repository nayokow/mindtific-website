<?php
/**
 * Mindtific Theme Functions
 *
 * @package Mindtific
 * @since 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Define theme constants
 */
define( 'MINDTIFIC_VERSION', '1.0.0' );
define( 'MINDTIFIC_DIR', get_template_directory() );
define( 'MINDTIFIC_URI', get_template_directory_uri() );

/**
 * Theme setup
 */
function mindtific_setup() {
    // Add default posts and comments RSS feed links to head
    add_theme_support( 'automatic-feed-links' );

    // Let WordPress manage the document title
    add_theme_support( 'title-tag' );

    // Enable support for Post Thumbnails on posts and pages
    add_theme_support( 'post-thumbnails' );

    // Custom image sizes for blog cards
    add_image_size( 'mindtific-card', 800, 500, true );
    add_image_size( 'mindtific-hero', 1200, 600, true );

    // Register navigation menus
    register_nav_menus( array(
        'primary'   => esc_html__( 'Primary Menu', 'mindtific' ),
        'footer'    => esc_html__( 'Footer Menu', 'mindtific' ),
    ) );

    // HTML5 markup support
    add_theme_support( 'html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ) );

    // Custom logo support
    add_theme_support( 'custom-logo', array(
        'height'      => 40,
        'width'       => 160,
        'flex-height' => true,
        'flex-width'  => true,
    ) );

    // Editor styles
    add_theme_support( 'editor-styles' );
    add_editor_style( 'assets/css/editor-style.css' );

    // Wide and full alignment support for Gutenberg
    add_theme_support( 'align-wide' );

    // Responsive embeds
    add_theme_support( 'responsive-embeds' );

    // Content width
    if ( ! isset( $content_width ) ) {
        $content_width = 900;
    }
}
add_action( 'after_setup_theme', 'mindtific_setup' );

/**
 * Enqueue scripts and styles
 */
function mindtific_scripts() {
    // Google Fonts - Inter and Space Mono (matching React site)
    wp_enqueue_style(
        'mindtific-google-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800&family=Space+Mono:wght@400;700&display=swap',
        array(),
        null
    );

    // Main theme stylesheet
    wp_enqueue_style(
        'mindtific-style',
        get_stylesheet_uri(),
        array(),
        MINDTIFIC_VERSION
    );

    // Custom stylesheet with all component styles
    wp_enqueue_style(
        'mindtific-custom',
        MINDTIFIC_URI . '/assets/css/custom.css',
        array( 'mindtific-style' ),
        MINDTIFIC_VERSION
    );

    // Navigation script
    wp_enqueue_script(
        'mindtific-navigation',
        MINDTIFIC_URI . '/assets/js/navigation.js',
        array(),
        MINDTIFIC_VERSION,
        true
    );

    // Comment reply script
    if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
        wp_enqueue_script( 'comment-reply' );
    }
}
add_action( 'wp_enqueue_scripts', 'mindtific_scripts' );

/**
 * Register widget areas
 */
function mindtific_widgets_init() {
    register_sidebar( array(
        'name'          => esc_html__( 'Footer Widget Area', 'mindtific' ),
        'id'            => 'footer-1',
        'description'   => esc_html__( 'Add widgets here for the footer area.', 'mindtific' ),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ) );
}
add_action( 'widgets_init', 'mindtific_widgets_init' );

/**
 * Custom excerpt length
 */
function mindtific_excerpt_length( $length ) {
    return 30;
}
add_filter( 'excerpt_length', 'mindtific_excerpt_length' );

/**
 * Custom excerpt "more" text
 */
function mindtific_excerpt_more( $more ) {
    return '&hellip;';
}
add_filter( 'excerpt_more', 'mindtific_excerpt_more' );

/**
 * Get estimated reading time for a post
 */
function mindtific_reading_time( $post_id = null ) {
    if ( ! $post_id ) {
        $post_id = get_the_ID();
    }
    $content    = get_post_field( 'post_content', $post_id );
    $word_count = str_word_count( strip_tags( $content ) );
    $minutes    = max( 1, ceil( $word_count / 200 ) );

    return sprintf(
        /* translators: %d: number of minutes */
        _n( '%d min read', '%d min read', $minutes, 'mindtific' ),
        $minutes
    );
}

/**
 * Get the main site URL (React app root)
 * WordPress is at /blog, main site is at root
 */
function mindtific_main_site_url( $path = '' ) {
    $site_url = home_url();
    // Remove /blog from the URL to get the main site root
    $main_url = preg_replace( '#/blog/?$#', '', $site_url );
    return trailingslashit( $main_url ) . ltrim( $path, '/' );
}

/**
 * Customize the body classes
 */
function mindtific_body_classes( $classes ) {
    if ( is_singular() ) {
        $classes[] = 'singular';
    }
    if ( is_home() || is_archive() || is_search() ) {
        $classes[] = 'blog-listing';
    }
    return $classes;
}
add_filter( 'body_class', 'mindtific_body_classes' );

/**
 * Add custom classes to post thumbnails
 */
function mindtific_post_thumbnail_class( $attr ) {
    $attr['class'] .= ' post-thumbnail-img';
    return $attr;
}
add_filter( 'wp_get_attachment_image_attributes', 'mindtific_post_thumbnail_class' );

/**
 * Customize the archive title
 */
function mindtific_archive_title( $title ) {
    if ( is_category() ) {
        $title = single_cat_title( '', false );
    } elseif ( is_tag() ) {
        $title = single_tag_title( '', false );
    } elseif ( is_author() ) {
        $title = get_the_author();
    }
    return $title;
}
add_filter( 'get_the_archive_title', 'mindtific_archive_title' );

/**
 * Add preconnect for Google Fonts
 */
function mindtific_resource_hints( $urls, $relation_type ) {
    if ( 'preconnect' === $relation_type ) {
        $urls[] = array(
            'href' => 'https://fonts.googleapis.com',
            'crossorigin' => '',
        );
        $urls[] = array(
            'href' => 'https://fonts.gstatic.com',
            'crossorigin' => 'anonymous',
        );
    }
    return $urls;
}
add_filter( 'wp_resource_hints', 'mindtific_resource_hints', 10, 2 );
