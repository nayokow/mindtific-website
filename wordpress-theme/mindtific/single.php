<?php
/**
 * The template for displaying single posts
 *
 * @package Mindtific
 * @since 1.0.0
 */

get_header();
?>

<main id="primary" class="site-main">
    <?php while ( have_posts() ) : the_post(); ?>

        <!-- Article Hero -->
        <section class="article-hero">
            <div class="container container--narrow">
                <!-- Breadcrumb -->
                <nav class="breadcrumb" aria-label="<?php esc_attr_e( 'Breadcrumb', 'mindtific' ); ?>">
                    <a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Blog', 'mindtific' ); ?></a>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    <?php
                    $categories = get_the_category();
                    if ( ! empty( $categories ) ) :
                    ?>
                        <a href="<?php echo esc_url( get_category_link( $categories[0]->term_id ) ); ?>">
                            <?php echo esc_html( $categories[0]->name ); ?>
                        </a>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    <?php endif; ?>
                    <span class="breadcrumb-current"><?php the_title(); ?></span>
                </nav>

                <!-- Category Badge -->
                <?php if ( ! empty( $categories ) ) : ?>
                    <a href="<?php echo esc_url( get_category_link( $categories[0]->term_id ) ); ?>" class="article-category-badge">
                        <?php echo esc_html( $categories[0]->name ); ?>
                    </a>
                <?php endif; ?>

                <!-- Title -->
                <h1 class="article-title"><?php the_title(); ?></h1>

                <!-- Meta Row -->
                <div class="article-meta">
                    <div class="article-author">
                        <?php echo get_avatar( get_the_author_meta( 'ID' ), 40, '', '', array( 'class' => 'article-author-avatar' ) ); ?>
                        <div class="article-author-info">
                            <span class="article-author-name"><?php the_author(); ?></span>
                            <span class="article-author-role"><?php echo esc_html( get_the_author_meta( 'description' ) ? get_the_author_meta( 'description' ) : __( 'Author', 'mindtific' ) ); ?></span>
                        </div>
                    </div>
                    <div class="article-meta-details">
                        <span class="article-date">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                            <time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>">
                                <?php echo esc_html( get_the_date( 'F j, Y' ) ); ?>
                            </time>
                        </span>
                        <span class="article-reading-time">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                            <?php echo esc_html( mindtific_reading_time() ); ?>
                        </span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Featured Image -->
        <?php if ( has_post_thumbnail() ) : ?>
            <section class="article-featured-image">
                <div class="container">
                    <div class="article-image-wrapper">
                        <?php the_post_thumbnail( 'mindtific-hero', array( 'loading' => 'eager' ) ); ?>
                    </div>
                </div>
            </section>
        <?php endif; ?>

        <!-- Article Content -->
        <section class="article-content-section">
            <div class="container container--narrow">
                <div class="article-content entry-content">
                    <?php the_content(); ?>
                </div>

                <!-- Tags -->
                <?php
                $tags = get_the_tags();
                if ( $tags ) :
                ?>
                    <div class="article-tags">
                        <?php foreach ( $tags as $tag ) : ?>
                            <a href="<?php echo esc_url( get_tag_link( $tag->term_id ) ); ?>" class="article-tag">
                                #<?php echo esc_html( $tag->name ); ?>
                            </a>
                        <?php endforeach; ?>
                    </div>
                <?php endif; ?>

                <!-- Share / Divider -->
                <div class="article-divider"></div>

                <!-- Author Bio -->
                <div class="author-bio-card">
                    <?php echo get_avatar( get_the_author_meta( 'ID' ), 64, '', '', array( 'class' => 'author-bio-avatar' ) ); ?>
                    <div class="author-bio-content">
                        <p class="author-bio-label"><?php esc_html_e( 'Written by', 'mindtific' ); ?></p>
                        <h3 class="author-bio-name"><?php the_author(); ?></h3>
                        <?php if ( get_the_author_meta( 'description' ) ) : ?>
                            <p class="author-bio-description"><?php echo esc_html( get_the_author_meta( 'description' ) ); ?></p>
                        <?php endif; ?>
                    </div>
                </div>

                <!-- Comments -->
                <?php
                if ( comments_open() || get_comments_number() ) :
                    comments_template();
                endif;
                ?>
            </div>
        </section>

        <!-- Related Posts -->
        <?php
        $related_cats = wp_get_post_categories( get_the_ID() );
        $related_args = array(
            'category__in'   => $related_cats,
            'post__not_in'   => array( get_the_ID() ),
            'posts_per_page' => 3,
            'orderby'        => 'rand',
        );
        $related_query = new WP_Query( $related_args );

        if ( $related_query->have_posts() ) :
        ?>
            <section class="related-posts">
                <div class="container">
                    <h2 class="related-posts-title"><?php esc_html_e( 'You Might Also Like', 'mindtific' ); ?></h2>
                    <div class="related-posts-grid">
                        <?php while ( $related_query->have_posts() ) : $related_query->the_post(); ?>
                            <article class="post-card">
                                <?php if ( has_post_thumbnail() ) : ?>
                                    <a href="<?php the_permalink(); ?>" class="post-card-image-link">
                                        <div class="post-card-image">
                                            <?php the_post_thumbnail( 'mindtific-card' ); ?>
                                        </div>
                                    </a>
                                <?php endif; ?>
                                <div class="post-card-body">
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
                                    <h2 class="post-card-title">
                                        <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
                                    </h2>
                                    <p class="post-card-excerpt"><?php echo esc_html( get_the_excerpt() ); ?></p>
                                </div>
                            </article>
                        <?php endwhile; ?>
                    </div>
                </div>
            </section>
        <?php
        endif;
        wp_reset_postdata();
        ?>

    <?php endwhile; ?>
</main>

<?php
get_footer();
