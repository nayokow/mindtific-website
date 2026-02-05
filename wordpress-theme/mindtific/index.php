<?php
/**
 * The main template file - Blog listing page
 *
 * @package Mindtific
 * @since 1.0.0
 */

get_header();
?>

<main id="primary" class="site-main">
    <!-- Blog Hero Section (matching BlogPage.tsx hero) -->
    <section class="blog-hero">
        <div class="container">
            <div class="blog-hero-content">
                <div class="blog-hero-badge">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                    <span><?php esc_html_e( 'Our Blog', 'mindtific' ); ?></span>
                </div>

                <h1 class="blog-hero-title">
                    <?php esc_html_e( 'Insights on Parenting &', 'mindtific' ); ?>
                    <br />
                    <span class="text-coral"><?php esc_html_e( 'Child Development', 'mindtific' ); ?></span>
                </h1>

                <p class="blog-hero-description">
                    <?php esc_html_e( 'Research-backed articles, practical tips, and stories from families using Mindtific to transform learning at home.', 'mindtific' ); ?>
                </p>
            </div>
        </div>
    </section>

    <!-- Category Filter -->
    <section class="blog-categories">
        <div class="container">
            <div class="category-list">
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="category-pill <?php echo ( ! is_category() && ! is_tag() && ! is_search() ) ? 'category-pill--active' : ''; ?>">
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
                ?>
                    <a href="<?php echo esc_url( get_category_link( $category->term_id ) ); ?>" class="category-pill">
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
                    $post_index = 0;
                    while ( have_posts() ) :
                        the_post();
                        $post_index++;
                    ?>
                        <article id="post-<?php the_ID(); ?>" <?php post_class( 'post-card' . ( $post_index === 1 && ! is_paged() ? ' post-card--featured' : '' ) ); ?>>
                            <?php if ( has_post_thumbnail() ) : ?>
                                <a href="<?php the_permalink(); ?>" class="post-card-image-link">
                                    <div class="post-card-image">
                                        <?php
                                        if ( $post_index === 1 && ! is_paged() ) {
                                            the_post_thumbnail( 'mindtific-hero', array( 'loading' => 'eager' ) );
                                        } else {
                                            the_post_thumbnail( 'mindtific-card' );
                                        }
                                        ?>
                                    </div>
                                </a>
                            <?php endif; ?>

                            <div class="post-card-body">
                                <!-- Meta: Category + Reading Time -->
                                <div class="post-card-meta">
                                    <?php
                                    $post_categories = get_the_category();
                                    if ( ! empty( $post_categories ) ) :
                                    ?>
                                        <a href="<?php echo esc_url( get_category_link( $post_categories[0]->term_id ) ); ?>" class="post-card-category">
                                            <?php echo esc_html( $post_categories[0]->name ); ?>
                                        </a>
                                    <?php endif; ?>
                                    <span class="post-card-reading-time">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                        <?php echo esc_html( mindtific_reading_time() ); ?>
                                    </span>
                                </div>

                                <!-- Title -->
                                <h2 class="post-card-title">
                                    <a href="<?php the_permalink(); ?>">
                                        <?php the_title(); ?>
                                    </a>
                                </h2>

                                <!-- Excerpt -->
                                <p class="post-card-excerpt">
                                    <?php echo esc_html( get_the_excerpt() ); ?>
                                </p>

                                <!-- Author & Date -->
                                <div class="post-card-footer">
                                    <div class="post-card-author">
                                        <?php echo get_avatar( get_the_author_meta( 'ID' ), 32, '', '', array( 'class' => 'post-card-avatar' ) ); ?>
                                        <span class="post-card-author-name"><?php the_author(); ?></span>
                                    </div>
                                    <time class="post-card-date" datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>">
                                        <?php echo esc_html( get_the_date( 'M j, Y' ) ); ?>
                                    </time>
                                </div>
                            </div>
                        </article>
                    <?php endwhile; ?>
                </div>

                <!-- Pagination -->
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
                <!-- No Posts Found -->
                <div class="no-posts">
                    <div class="no-posts-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                    </div>
                    <h2><?php esc_html_e( 'No Posts Yet', 'mindtific' ); ?></h2>
                    <p><?php esc_html_e( 'We\'re preparing valuable content about parenting, child development, and meaningful learning. Check back soon!', 'mindtific' ); ?></p>
                </div>
            <?php endif; ?>
        </div>
    </section>

    <!-- Newsletter Signup (matching BlogPage.tsx) -->
    <section class="newsletter-section">
        <div class="container">
            <div class="newsletter-card">
                <div class="newsletter-orb newsletter-orb--top"></div>
                <div class="newsletter-orb newsletter-orb--bottom"></div>
                <div class="newsletter-content">
                    <h3 class="newsletter-title"><?php esc_html_e( 'Stay Updated', 'mindtific' ); ?></h3>
                    <p class="newsletter-description">
                        <?php esc_html_e( 'Subscribe to receive our latest articles on parenting, learning, and child development', 'mindtific' ); ?>
                    </p>
                    <form class="newsletter-form" action="#" method="post">
                        <input type="email" name="email" placeholder="<?php esc_attr_e( 'Enter your email', 'mindtific' ); ?>" required class="newsletter-input" />
                        <button type="submit" class="newsletter-button">
                            <?php esc_html_e( 'Subscribe', 'mindtific' ); ?>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
</main>

<?php
get_footer();
