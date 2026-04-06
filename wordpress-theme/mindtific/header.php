<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site">
    <!-- Navbar - Matching React site's Navbar.tsx -->
    <header id="masthead" class="site-header">
        <nav class="navbar" role="navigation" aria-label="<?php esc_attr_e( 'Main Navigation', 'mindtific' ); ?>">
            <div class="navbar-container">
                <!-- Logo -->
                <a href="<?php echo esc_url( mindtific_main_site_url() ); ?>" class="navbar-logo" aria-label="<?php esc_attr_e( 'Mindtific Home', 'mindtific' ); ?>">
                    Mindtific
                </a>

                <!-- Desktop Navigation Links -->
                <div class="navbar-links" role="menubar">
                    <a href="<?php echo esc_url( mindtific_main_site_url( 'our-approach' ) ); ?>" class="navbar-link" role="menuitem">
                        <?php esc_html_e( 'Our Approach', 'mindtific' ); ?>
                    </a>
                    <a href="<?php echo esc_url( mindtific_main_site_url( 'how-it-works' ) ); ?>" class="navbar-link" role="menuitem">
                        <?php esc_html_e( 'How It Works', 'mindtific' ); ?>
                    </a>
                    <a href="<?php echo esc_url( mindtific_main_site_url( 'insights' ) ); ?>" class="navbar-link" role="menuitem">
                        <?php esc_html_e( 'Insights', 'mindtific' ); ?>
                    </a>
                    <a href="<?php echo esc_url( mindtific_main_site_url( 'about' ) ); ?>" class="navbar-link" role="menuitem">
                        <?php esc_html_e( 'About', 'mindtific' ); ?>
                    </a>
                    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="navbar-link navbar-link--active" role="menuitem">
                        <?php esc_html_e( 'Blog', 'mindtific' ); ?>
                    </a>
                </div>

                <!-- Login Button (Desktop) -->
                <a href="https://app.mindtific.com" class="navbar-cta" target="_blank" rel="noopener noreferrer">
                    <?php esc_html_e( 'Login', 'mindtific' ); ?>
                </a>

                <!-- Mobile Menu Toggle -->
                <button class="navbar-toggle" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="<?php esc_attr_e( 'Toggle Menu', 'mindtific' ); ?>">
                    <svg class="navbar-toggle-icon navbar-toggle-icon--menu" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="4" x2="20" y1="12" y2="12"></line>
                        <line x1="4" x2="20" y1="6" y2="6"></line>
                        <line x1="4" x2="20" y1="18" y2="18"></line>
                    </svg>
                    <svg class="navbar-toggle-icon navbar-toggle-icon--close" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 6 6 18"></path>
                        <path d="m6 6 12 12"></path>
                    </svg>
                </button>
            </div>
        </nav>

        <!-- Mobile Menu Overlay -->
        <div id="mobile-menu" class="mobile-menu" role="dialog" aria-modal="true" aria-label="<?php esc_attr_e( 'Mobile Navigation', 'mindtific' ); ?>">
            <div class="mobile-menu-content">
                <a href="<?php echo esc_url( mindtific_main_site_url( 'our-approach' ) ); ?>" class="mobile-menu-link">
                    <?php esc_html_e( 'Our Approach', 'mindtific' ); ?>
                </a>
                <a href="<?php echo esc_url( mindtific_main_site_url( 'how-it-works' ) ); ?>" class="mobile-menu-link">
                    <?php esc_html_e( 'How It Works', 'mindtific' ); ?>
                </a>
                <a href="<?php echo esc_url( mindtific_main_site_url( 'insights' ) ); ?>" class="mobile-menu-link">
                    <?php esc_html_e( 'Insights', 'mindtific' ); ?>
                </a>
                <a href="<?php echo esc_url( mindtific_main_site_url( 'about' ) ); ?>" class="mobile-menu-link">
                    <?php esc_html_e( 'About', 'mindtific' ); ?>
                </a>
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="mobile-menu-link mobile-menu-link--active">
                    <?php esc_html_e( 'Blog', 'mindtific' ); ?>
                </a>
                <a href="https://app.mindtific.com" class="mobile-menu-cta" target="_blank" rel="noopener noreferrer">
                    <?php esc_html_e( 'Login', 'mindtific' ); ?>
                </a>
            </div>
        </div>
    </header>

    <div id="content" class="site-content">
