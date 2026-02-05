<?php
/**
 * Custom search form template
 *
 * @package Mindtific
 * @since 1.0.0
 */
?>

<form role="search" method="get" class="search-form" action="<?php echo esc_url( home_url( '/' ) ); ?>">
    <label class="screen-reader-text" for="search-field"><?php esc_html_e( 'Search for:', 'mindtific' ); ?></label>
    <div class="search-form-inner">
        <svg class="search-form-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input
            type="search"
            id="search-field"
            class="search-form-input"
            placeholder="<?php esc_attr_e( 'Search articles...', 'mindtific' ); ?>"
            value="<?php echo get_search_query(); ?>"
            name="s"
        />
        <button type="submit" class="search-form-button">
            <?php esc_html_e( 'Search', 'mindtific' ); ?>
        </button>
    </div>
</form>
