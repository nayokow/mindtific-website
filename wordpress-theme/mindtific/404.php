<?php
/**
 * The template for displaying 404 pages (not found)
 *
 * @package Mindtific
 * @since 1.0.0
 */

get_header();
?>

<main id="primary" class="site-main">
    <section class="error-404">
        <div class="container container--narrow">
            <div class="error-404-content">
                <div class="error-404-icon">
                    <div class="error-404-icon-inner">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
                    </div>
                </div>

                <h1 class="error-404-title"><?php esc_html_e( '404', 'mindtific' ); ?></h1>
                <h2 class="error-404-subtitle"><?php esc_html_e( 'Page Not Found', 'mindtific' ); ?></h2>
                <p class="error-404-description">
                    <?php esc_html_e( 'The page you\'re looking for doesn\'t exist or has been moved. Let\'s get you back on track.', 'mindtific' ); ?>
                </p>

                <div class="error-404-actions">
                    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="btn-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
                        <?php esc_html_e( 'Back to Blog', 'mindtific' ); ?>
                    </a>
                    <a href="<?php echo esc_url( mindtific_main_site_url() ); ?>" class="btn-secondary">
                        <?php esc_html_e( 'Go to Homepage', 'mindtific' ); ?>
                    </a>
                </div>

                <!-- Search -->
                <div class="error-404-search">
                    <p class="error-404-search-label"><?php esc_html_e( 'Or try searching:', 'mindtific' ); ?></p>
                    <?php get_search_form(); ?>
                </div>
            </div>
        </div>
    </section>
</main>

<?php
get_footer();
