<?php
/**
 * The template for displaying comments
 *
 * @package Mindtific
 * @since 1.0.0
 */

if ( post_password_required() ) {
    return;
}
?>

<div id="comments" class="comments-area">
    <?php if ( have_comments() ) : ?>
        <h2 class="comments-title">
            <?php
            $comment_count = get_comments_number();
            printf(
                /* translators: 1: number of comments, 2: post title */
                esc_html( _nx(
                    '%1$s Comment on &ldquo;%2$s&rdquo;',
                    '%1$s Comments on &ldquo;%2$s&rdquo;',
                    $comment_count,
                    'comments title',
                    'mindtific'
                ) ),
                number_format_i18n( $comment_count ),
                '<span>' . wp_kses_post( get_the_title() ) . '</span>'
            );
            ?>
        </h2>

        <ol class="comment-list">
            <?php
            wp_list_comments( array(
                'style'       => 'ol',
                'short_ping'  => true,
                'avatar_size' => 40,
                'callback'    => 'mindtific_comment_callback',
            ) );
            ?>
        </ol>

        <?php
        the_comments_navigation( array(
            'prev_text' => esc_html__( 'Older Comments', 'mindtific' ),
            'next_text' => esc_html__( 'Newer Comments', 'mindtific' ),
        ) );
        ?>

    <?php endif; ?>

    <?php if ( ! comments_open() && get_comments_number() && post_type_supports( get_post_type(), 'comments' ) ) : ?>
        <p class="no-comments"><?php esc_html_e( 'Comments are closed.', 'mindtific' ); ?></p>
    <?php endif; ?>

    <?php
    comment_form( array(
        'class_form'    => 'comment-form',
        'title_reply'   => esc_html__( 'Leave a Comment', 'mindtific' ),
        'comment_field' => '<div class="comment-form-comment"><label for="comment">' . esc_html__( 'Comment', 'mindtific' ) . '</label><textarea id="comment" name="comment" cols="45" rows="6" required></textarea></div>',
        'submit_button' => '<button type="submit" name="%1$s" id="%2$s" class="%3$s btn-primary">%4$s</button>',
    ) );
    ?>
</div>

<?php
/**
 * Custom comment callback
 */
if ( ! function_exists( 'mindtific_comment_callback' ) ) :
    function mindtific_comment_callback( $comment, $args, $depth ) {
        $tag = ( 'div' === $args['style'] ) ? 'div' : 'li';
        ?>
        <<?php echo esc_html( $tag ); ?> id="comment-<?php comment_ID(); ?>" <?php comment_class( 'comment-item' ); ?>>
            <article class="comment-body">
                <div class="comment-header">
                    <div class="comment-author-info">
                        <?php echo get_avatar( $comment, 40, '', '', array( 'class' => 'comment-avatar' ) ); ?>
                        <div>
                            <cite class="comment-author-name"><?php comment_author_link(); ?></cite>
                            <time class="comment-date" datetime="<?php comment_time( 'c' ); ?>">
                                <?php
                                printf(
                                    /* translators: 1: date, 2: time */
                                    esc_html__( '%1$s at %2$s', 'mindtific' ),
                                    get_comment_date(),
                                    get_comment_time()
                                );
                                ?>
                            </time>
                        </div>
                    </div>
                </div>

                <?php if ( '0' === $comment->comment_approved ) : ?>
                    <p class="comment-awaiting-moderation"><?php esc_html_e( 'Your comment is awaiting moderation.', 'mindtific' ); ?></p>
                <?php endif; ?>

                <div class="comment-content">
                    <?php comment_text(); ?>
                </div>

                <div class="comment-actions">
                    <?php
                    comment_reply_link( array_merge( $args, array(
                        'depth'     => $depth,
                        'max_depth' => $args['max_depth'],
                    ) ) );
                    edit_comment_link( esc_html__( 'Edit', 'mindtific' ) );
                    ?>
                </div>
            </article>
        <?php
    }
endif;
