import React from "react";
import { ActivityIndicator, View, StyleSheet } from "react-native";

export default function LoadingIndicator() {
	return (
		<View style={styles.container}>
			<ActivityIndicator />
		</View>
	);
}

const styles = StyleSheet.create({
	container: { paddingVertical: 16, alignItems: "center" }
});


