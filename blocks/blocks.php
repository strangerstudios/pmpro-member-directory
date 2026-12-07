<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}


/**
 * Require compiled blocks.
 */
require_once( "dist/profile/block.php" );
require_once( "dist/directory/block.php" );

// Block styling
function pmpromd_register_profile_styling() {
	wp_enqueue_style(
		'pmpromd-block-styling',
		plugins_url( '/css/blocks.css', __FILE__ ),
		array(),
		PMPRO_MEMBER_DIRECTORY_VERSION
	);
}
add_action( 'enqueue_block_editor_assets', 'pmpromd_register_profile_styling' );

/**
 * Only let users who can view member data render the Directory and Profile blocks through the REST block renderer.
 *
 * The block editor doesn't use the renderer for these blocks, and it runs their render callbacks for any user
 * who can edit posts, without the content ever being saved.
 *
 * @since 2.4
 *
 * @param mixed           $result  Response to replace the requested version with.
 * @param WP_REST_Server  $server  Server instance.
 * @param WP_REST_Request $request Request used to generate the response.
 * @return mixed The original result, or a WP_Error if the user can't render these blocks.
 */
function pmpromd_restrict_block_renderer( $result, $server, $request ) {
	// Routes are matched case-insensitively, so check the same way.
	if ( preg_match( '#^/wp/v2/block-renderer/pmpro-member-directory/#i', $request->get_route() ) && ! current_user_can( 'pmpro_memberslist' ) ) {
		return new WP_Error( 'rest_forbidden', __( 'Sorry, you are not allowed to render this block.', 'pmpro-member-directory' ), array( 'status' => rest_authorization_required_code() ) );
	}

	return $result;
}
add_filter( 'rest_pre_dispatch', 'pmpromd_restrict_block_renderer', 10, 3 );