import React from "react";
import { SafeAreaView, ScrollView } from "react-native";
import Box from "../../components/Box";
import Column from "../../components/Column";
import Row from "../../components/Row";
import styles from "../../styles";

export default function Index() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Row>
          <Column>
            <Box>#1</Box>
            <Box>#2</Box>
          </Column>
          <Column>
            <Box>#3</Box>
            <Box>#4</Box>
          </Column>
        </Row>

        <Row>
          <Column>
            <Box>#5</Box>
            <Box>#6</Box>
          </Column>
          <Column>
            <Box>#7</Box>
            <Box>#8</Box>
          </Column>
        </Row>

        <Row>
          <Column>
            <Box>#9</Box>
            <Box>#10</Box>
          </Column>
          <Column>
            <Box>#11</Box>
            <Box>#12</Box>
          </Column>
        </Row>
      </ScrollView>
    </SafeAreaView>
  );
}