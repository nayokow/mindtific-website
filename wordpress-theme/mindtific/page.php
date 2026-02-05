<?php
/**
 * The template for displaying pages
 *
 * @package Mindtific
 * @since 1.0.0
 */

get_header();
?>

<main id="primary" class="site-main">
    <?php while ( have_posts() ) : the_post(); ?>

        <section class="page-hero">
            <div class="container container--narrow">
                <h1 class="page-title"><?php the_title(); ?></h1>
            </div>
        </section>

        <?php if ( has_post_thumbnail() ) : ?>
            <section class="article-featured-image">
                <div class="container">
                    <div class="article-image-wrapper">
                        <?php the_post_thumbnail( 'mindtific-hero', array( 'loading' => 'eager' ) ); ?>
                    </div>
                </div>
            </section>
        <?php endif; ?>

        <section class="article-content-section">
            <div class="container container--narrow">
                <div class="article-content entry-content">
                    <?php the_content(); ?>
                </div>

                <?php
                if ( comments_open() || get_comments_number() ) :
                    comments_template();
                endif;
                ?>
            </div>
        </section>

    <?php endwhile; ?>
</main>

<?php
get_footer();
