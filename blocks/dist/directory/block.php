<?php

defined( 'ABSPATH' ) || die( 'File cannot be accessed directly' );

// See if block editor is available.
if ( ! function_exists( 'register_block_type' ) ) {
	return;
}

// Register block type.
function pmpromd_register_directory_block() {

	wp_register_script( 
		'pmpromd-directory-block', 
		plugins_url( 'block.build.js', __FILE__ ), 
		array( 'wp-i18n', 'wp-element', 'wp-blocks', 'wp-components', 'wp-api', 'wp-block-editor', 'react-jsx-runtime', 'pmpro_admin' ),
		PMPRO_MEMBER_DIRECTORY_VERSION
	);

	register_block_type( 'pmpro-member-directory/directory', array(
		'api_version' => 3,
		'editor_script' => 'pmpromd-directory-block',
		'editor_style' => 'pmpromd-block-styling',
		'render_callback' => 'pmpromd_shortcode'
	) );

}
add_action( 'init', 'pmpromd_register_directory_block' );