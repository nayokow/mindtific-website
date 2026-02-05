<?php
/**
 * The template for displaying archive pages (categories, tags, dates)
 *
 * @package Mindtific
 * @since 1.0.0
 */

get_header();
?>

<main id="primary" class="site-main">
    <!-- Archive Hero -->
    <section class="blog-hero">
        <div class="container">
            <div class="blog-hero-content">
                <div class="blog-hero-badge">
                    <?php if ( is_category() ) : ?>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>
                        <span><?php esc_html_e( 'Category', 'mindtific' ); ?></span>
                    <?php elseif ( is_tag() ) : ?>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg>
                        <span><?php esc_html_e( 'Tag', 'mindtific' ); ?></span>
                    <?php else : ?>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                        <span><?php esc_html_e( 'Archive', 'mindtific' ); ?></span>
                    <?php endif; ?>
                </div>

                <h1 class="blog-hero-title">
                    <?php the_archive_title(); ?>
                </h1>

                <?php if ( get_the_archive_description() ) : ?>
                    <div class="blog-hero-description">
                        <?php the_archive_description(); ?>
                    </div>
                <?php endif; ?>
            </div>
        </div>
    </section>

    <!-- Category Filter -->
    <section class="blog-categories">
        <div class="container">
            <div class="category-list">
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="category-pill">
                    <?php esc_html_e( 'All Posts', 'mindtific' ); ?>
                </a>
                <?php
                $categories = get_categories( array(
                    'orderby'    => 'count',
                    'order'      => 'DESC',
                    'hide_empty' => true,
                    'number'     => 6,
                ) );
                foreach ( $categories as $category ) :
                    $is_active = ( is_category( $category->term_id ) ) ? ' category-pill--active' : '';
                ?>
                    <a href="<?php echo esc_url( get_category_link( $category->term_id ) ); ?>" class="category-pill<?php echo esc_attr( $is_active ); ?>">
                        <?php echo esc_html( $category->name ); ?>
                    </a>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- Blog Posts Grid -->
    <section class="blog-posts">
        <div class="container">
            <?php if ( have_posts() ) : ?>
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
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                    </div>
                    <h2><?php esc_html_e( 'No posts found', 'mindtific' ); ?></h2>
                    <p><?php esc_html_e( 'No posts match this criteria. Try browsing all posts instead.', 'mindtific' ); ?></p>
                    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="btn-primary"><?php esc_html_e( 'View All Posts', 'mindtific' ); ?></a>
                </div>
            <?php endif; ?>
        </div>
    </section>
</main>

<?php
get_footer();
