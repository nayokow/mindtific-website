    </div><!-- #content -->

    <!-- Footer - Matching React site's Footer.tsx -->
    <footer id="colophon" class="site-footer">
        <div class="footer-container">
            <div class="footer-grid">
                <!-- Brand Column -->
                <div class="footer-brand">
                    <h2 class="footer-logo">MINDTIFIC</h2>
                    <p class="footer-tagline">
                        <?php esc_html_e( 'Embracing the analog-backed digital play that weaves family bonds with thoughtful, pedagogically-rooted EdTech.', 'mindtific' ); ?>
                    </p>
                </div>

                <!-- Quick Links Column -->
                <div class="footer-links">
                    <h3 class="footer-heading"><?php esc_html_e( 'Quick Links', 'mindtific' ); ?></h3>
                    <ul class="footer-link-list">
                        <li>
                            <a href="<?php echo esc_url( mindtific_main_site_url( 'methodology' ) ); ?>">
                                <?php esc_html_e( 'Methodology', 'mindtific' ); ?>
                            </a>
                        </li>
                        <li>
                            <a href="<?php echo esc_url( home_url( '/' ) ); ?>">
                                <?php esc_html_e( 'Blog', 'mindtific' ); ?>
                            </a>
                        </li>
                        <li>
                            <a href="<?php echo esc_url( mindtific_main_site_url( 'philosophy' ) ); ?>">
                                <?php esc_html_e( 'Philosophy', 'mindtific' ); ?>
                            </a>
                        </li>
                    </ul>
                </div>

                <!-- Contact Column -->
                <div class="footer-contact">
                    <h3 class="footer-heading"><?php esc_html_e( 'Contact Us', 'mindtific' ); ?></h3>
                    <ul class="footer-contact-list">
                        <li>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                            <a href="mailto:hello@mindtific.com">hello@mindtific.com</a>
                        </li>
                        <li>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                            <a href="tel:+16506090491">+1 (650) 609-0491</a>
                        </li>
                        <li>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                            <span><?php esc_html_e( 'San Francisco, CA', 'mindtific' ); ?></span>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Footer Bottom -->
            <div class="footer-divider"></div>
            <div class="footer-bottom">
                <p class="footer-copyright">
                    &copy; <?php echo esc_html( date( 'Y' ) ); ?> <?php esc_html_e( 'Mindtific Edutech Inc. All rights reserved.', 'mindtific' ); ?>
                </p>
                <div class="footer-bottom-links">
                    <span class="footer-heart">
                        Made with
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#E8846B" stroke="#E8846B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                    </span>
                    <a href="<?php echo esc_url( mindtific_main_site_url( 'privacy-policy' ) ); ?>">
                        <?php esc_html_e( 'Privacy Policy', 'mindtific' ); ?>
                    </a>
                    <a href="<?php echo esc_url( mindtific_main_site_url( 'terms-of-service' ) ); ?>">
                        <?php esc_html_e( 'Terms of Service', 'mindtific' ); ?>
                    </a>
                </div>
            </div>
        </div>
    </footer>
</div><!-- #page -->

<?php wp_footer(); ?>

</body>
</html>
