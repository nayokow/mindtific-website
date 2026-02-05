<?php
/**
 * The template for displaying search results
 *
 * @package Mindtific
 * @since 1.0.0
 */

get_header();
?>

<main id="primary" class="site-main">
    <!-- Search Hero -->
    <section class="blog-hero">
        <div class="container">
            <div class="blog-hero-content">
                <div class="blog-hero-badge">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    <span><?php esc_html_e( 'Search Results', 'mindtific' ); ?></span>
                </div>

                <h1 class="blog-hero-title">
                    <?php
                    printf(
                        /* translators: %s: search query */
                        esc_html__( 'Results for "%s"', 'mindtific' ),
                        '<span class="text-coral">' . esc_html( get_search_query() ) . '</span>'
                    );
                    ?>
                </h1>

                <!-- Search Form -->
                <div class="search-hero-form">
                    <?php get_search_form(); ?>
                </div>
            </div>
        </div>
    </section>

    <!-- Search Results -->
    <section class="blog-posts">
        <div class="container">
            <?php if ( have_posts() ) : ?>
                <p class="search-results-count">
                    <?php
                    printf(
                        /* translators: %d: number of results */
                        esc_html( _n( '%d result found', '%d results found', $wp_query->found_posts, 'mindtific' ) ),
                        intval( $wp_query->found_posts )
                    );
                    ?>
                </p>

                <div class="posts-grid">
                    <?php
                    while ( have_posts() ) :
                        the_post();
                        get_template_part( 'template-parts/content' );
                    endwhile;
                    ?>
                </div>

                <div class="blog-pagination">
                    <?php
                    the_posts_pagination( array(
                        'mid_size'  => 2,
                        'prev_text' => '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>' . esc_html__( 'Previous', 'mindtific' ),
                        'next_text' => esc_html__( 'Next', 'mindtific' ) . '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
                    ) );
                    ?>
                </div>
            <?php else : ?>
                <div class="no-posts">
                    <div class="no-posts-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    </div>
                    <h2><?php esc_html_e( 'No results found', 'mindtific' ); ?></h2>
                    <p><?php esc_html_e( 'Sorry, no posts matched your search. Try using different keywords.', 'mindtific' ); ?></p>
                    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="btn-primary"><?php esc_html_e( 'Browse All Posts', 'mindtific' ); ?></a>
                </div>
            <?php endif; ?>
        </div>
    </section>
</main>

<?php
get_footer();
