<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Adds API Key field to advanced settings page
 * Note: The filter escapes during it's output and not needed within this function.
 * 
 * @since 2.1
 * 
 * @param array $fields The existing fields on the PMPro Advanced Settings page.
 * @return array $fields The modified fields with the Google Maps API Key field added.
 */
function pmpromd_add_google_maps_api_key_setting( $fields ) {

	remove_filter( 'pmpro_custom_advanced_settings','pmpromm_advanced_settings_field', 20 );

	// Get the option for the API key and it's status. It will be filtered by the `option_{option_name}` filter.
	$api_key = get_option( 'pmpro_pmpromd_maps_api_key' );
	$key_status = get_option( 'pmpro_pmpromd_maps_api_key_status' );
	
	// If there's no API key, then we show a link to getting the API key or we get the response.
	if ( empty( $api_key ) ) {
		$description = '<a href="https://www.paidmembershipspro.com/add-ons/member-directory/#google-maps-api-key" target="_BLANK">' . esc_html__( 'Obtain Your Google Maps API Key', 'pmpro-member-directory' ).'</a>';
	} else {
		$description = '<code>' . esc_html__( 'API Key Status', 'pmpro-member-directory' ) . ': ' . esc_html( $key_status ) . '</code>';
	}

	$fields['pmpromd_maps_api_key'] = array(
		'field_name' => 'pmpromd_maps_api_key',
		'field_type' => 'text',
		'label' => __( 'Google Maps API Key', 'pmpro-member-directory' ),
		'description' => $description
	);
	
	return $fields;
}
add_filter( 'pmpro_custom_advanced_settings', 'pmpromd_add_google_maps_api_key_setting', 5 );

/**
 * Adds the Google Map ID field to advanced settings page
 * Note: The filter escapes during its output and no escaping is needed within this function.
 *
 * @since 2.4
 * 
 * @param array $fields The existing fields on the PMPro Advanced Settings page.
 * @return array $fields The modified fields with the Google Maps Map ID field added.
 */
function pmpromd_add_google_maps_map_id_setting( $fields ) {

	// Show the map ID that is saved, or a link to the docs for creating one.
	$map_id = get_option( 'pmpro_pmpromd_maps_map_id' );
	if ( empty( $map_id ) ) {
		$description = '<a href="https://developers.google.com/maps/documentation/get-map-id" target="_BLANK">' . esc_html__( 'Create a Map ID in the Google Cloud Console', 'pmpro-member-directory' ) . '</a>. ' . esc_html__( 'Optional, but required to use the newer advanced map markers.', 'pmpro-member-directory' );
	} else {
		$description = esc_html__( 'Map ID in use.', 'pmpro-member-directory' ) . ' ' . esc_html__( 'The map styling is managed in the Google Cloud Console and the styles set through the pmpromd_map_styles filter are ignored.', 'pmpro-member-directory' );
	}

	$fields['pmpromd_maps_map_id'] = array(
		'field_name' => 'pmpromd_maps_map_id',
		'field_type' => 'text',
		'label' => __( 'Google Maps Map ID', 'pmpro-member-directory' ),
		'description' => $description
	);

	return $fields;
}
add_filter( 'pmpro_custom_advanced_settings', 'pmpromd_add_google_maps_map_id_setting', 6 );

/**
 * Test the API key upon saving the PMPro Advanced Settings.
 * 
 * @since 2.1
 *
 */
function pmpromd_test_maps_api() {

	// Only load this function if the PMPro Advanced Settings page is being loaded and nonce passes.
	$is_settings_page = ! empty( $_REQUEST['page'] ) && $_REQUEST['page'] === 'pmpro-advancedsettings';
	if ( ! $is_settings_page ) {
		return;
	}
	$nonce_valid =  ! empty( $_REQUEST['pmpro_advancedsettings_nonce'] ) && check_admin_referer( 'savesettings', 'pmpro_advancedsettings_nonce' );
	if ( ! $nonce_valid ) {
		return;
	}

	// Only load this if we have an API key in the request and the person is a manager.
	if ( ! empty( $_REQUEST['pmpromd_maps_api_key'] ) && current_user_can( 'manage_options' ) ) {

		$current_key = get_option( 'pmpro_pmpromd_maps_api_key' );
		$new_key = trim( sanitize_text_field( wp_unslash( $_REQUEST['pmpromd_maps_api_key'] ) ) );
		$api_key_status = get_option( 'pmpro_pmpromd_maps_api_key_status' );

		//API key differs or the status is not OK, let's test the key.
		if ( $new_key !== $current_key || $api_key_status !== 'OK' ) {

			/**
			 * This is a sample address used to test if the API key entered works as expected. 
			 */
			$member_address = array(
				'street' 	=> '1313 Disneyland Drive',
				'city' 		=> 'Anaheim',
				'state' 	=> 'CA',
				'zip' 		=> '92802'
			);
			
			add_filter( 'pmpromd_maps_geocoding_api_key', 'pmpromd_use_api_key_on_save' );
			$geocoded_result = pmpromd_geocode_map_address( $member_address, false, true );

			if ( $geocoded_result->status == 'OK' ) {
				update_option( 'pmpro_pmpromd_maps_api_key_status', 'OK' );
			} else {
				$status = sanitize_text_field( $geocoded_result->status . ' ' . $geocoded_result->error_message );
				update_option( 'pmpro_pmpromd_maps_api_key_status', $status );
			}

		}

	}

}
add_action( 'admin_init', 'pmpromd_test_maps_api' );

/**
 * Sets the geocoding API key to the $_REQUEST value instead of a stored value. This is used when testing the API key.
 * 
 * @since 2.1
 * 
 * @param  string $api_key The current API Key
 * @return string The API key found in the $_REQUEST var
 */
function pmpromd_use_api_key_on_save( $api_key ) {

	// Only hooked from pmpromd_test_maps_api(), after check_admin_referer( 'savesettings' ) and the manage_options check.
	if ( ! empty( $_REQUEST['pmpromd_maps_api_key'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Nonce verified in pmpromd_test_maps_api().
		$api_key = trim( sanitize_text_field( wp_unslash( $_REQUEST['pmpromd_maps_api_key'] ) ) ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Nonce verified in pmpromd_test_maps_api().

		// Try to delete the old options for now.
		// This should be deprecated later on.
		delete_option( 'pmpro_pmpromm_api_key' );
		delete_option( 'pmpro_pmpromm_api_key_status' );
	}

	return $api_key;
}

/**
 * Adds the API key status to site health
 * 
 * @since 2.1
 *
 * @param array $fields The site health fields array.
 */
function pmpromd_maps_key_status_site_health( $fields ) {

	if ( ! isset( $fields['pmpro'] ) ) {
		return $fields;
	}

	$map_data = array( 'pmpromd_maps_api_key_status' => array(
		'label' => __( 'Membership Maps API Key Status', 'pmpro-member-directory' ),
		'value' => esc_html( get_option( 'pmpro_pmpromd_maps_api_key_status' ) ),
	) );

	$fields['pmpro']['fields'] = array_merge( $fields['pmpro']['fields'], $map_data );

	return $fields;

}
add_filter( 'debug_information', 'pmpromd_maps_key_status_site_health', 11, 1 );

/**
 * Backwards compatibility for get_option calls to get 'old' value for the API key as the default option.
 * 
 * @since 2.1
 */
function pmpromd_default_maps_api_key_value( $default_value ) {
	$old_value = get_option( 'pmpro_pmpromm_api_key' );
	
	if ( $old_value ) {
		$default_value = $old_value;
	}

	return $default_value;
}
add_filter( 'default_option_pmpro_pmpromd_maps_api_key', 'pmpromd_default_maps_api_key_value' );
