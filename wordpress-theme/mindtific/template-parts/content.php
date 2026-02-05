<?php
/**
 * Template part for displaying post cards in listing pages
 *
 * @package Mindtific
 * @since 1.0.0
 */
?>

<article id="post-<?php the_ID(); ?>" <?php post_class( 'post-card' ); ?>>
    <?php if ( has_post_thumbnail() ) : ?>
        <a href="<?php the_permalink(); ?>" class="post-card-image-link">
            <div class="post-card-image">
                <?php the_post_thumbnail( 'mindtific-card' ); ?>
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
