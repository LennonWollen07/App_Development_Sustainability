import { communicationManager } from "@/Communication_manager";
import { useState } from "react";
import {
    Image,
    ImageSource,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

// wraps all the content in a wrapper for if context ends up being needed
export default function PageWrapper() {
  return <PageContent />;
}

// the content of the page
export function PageContent() {
  return (
    <View style={styles.main}>
      {/* title section */}
      <View style={styles.main__title}>
        <Text style={styles.main__title__text}>Buggy Controller</Text>
      </View>
      {/* CO2 display */}
      <DisplaySection
        title={"CO2 Value"}
        value={communicationManager.getCO2()}
        description={"Amount of CO2 in the air."}
      />
      {/* PH display */}
      <DisplaySection
        title={"PH Value"}
        value={communicationManager.getPH()}
        description={"PH level of the water."}
      />
      {/* controller buttons */}
      <ButtonsSection />
    </View>
  );
}

// display section props
interface DisplaySectionProps {
  title: string;
  value: number;
  description: string;
}

// display section component for showing the CO2 and PH values
export function DisplaySection(props: DisplaySectionProps) {
  const { title, value, description } = props;
  return (
    <View style={styles.main__display}>
      {/* title */}
      <View style={styles.main__display__title}>
        <Text style={styles.main__display__title__text}>{title}</Text>
      </View>
      {/* value */}
      <View style={styles.main__display__value}>
        <Text style={styles.main__display__value__number}>{value}</Text>
      </View>
      {/* description */}
      <View style={styles.main__display__description}>
        <Text style={styles.main__display__description__text}>
          {description}
        </Text>
      </View>
    </View>
  );
}

export function ButtonsSection() {
  return (
    <View style={styles.main__controls}>
      {/* left section */}
      <View style={styles.main__controls__columnEdge}>
        <ControlButton
          buttonImage={require("../../assets/images/left_rotate.png")}
        ></ControlButton>
        <ControlButton
          buttonImage={require("../../assets/images/left_arrow.png")}
        ></ControlButton>
        {/* middle section */}
      </View>
      <View style={styles.main__controls__columnMiddle}>
        <ControlButton
          buttonImage={require("../../assets/images/up_arrow.png")}
        ></ControlButton>
        <ControlButton
          buttonImage={require("../../assets/images/down_arrow.png")}
        ></ControlButton>
      </View>
      {/* right section */}
      <View style={styles.main__controls__columnEdge}>
        <ControlButton
          buttonImage={require("../../assets/images/right_rotate.png")}
        ></ControlButton>
        <ControlButton
          buttonImage={require("../../assets/images/right_arrow.png")}
        ></ControlButton>
      </View>
    </View>
  );
}

// props for the buttons
interface ButtonProps {
  buttonImage: ImageSource;
}

// button component
export function ControlButton(props: ButtonProps) {
  const { buttonImage } = props;
  // is the button being held down
  const [buttonActive, setButtonActive] = useState(false);
  return (
    <Pressable
      onPressIn={() => setButtonActive(true)}
      onPressOut={() => {
        setButtonActive(false);
      }}
      style={[
        styles.U__button,
        // responsive button style
        { backgroundColor: buttonActive ? "#bbddcc" : "#ddffee" },
      ]}
    >
      <Image source={buttonImage} style={styles.U__image} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // the container that holds everything
  main: {
    width: "100%",
    height: "100%",
    boxSizing: "border-box",
    backgroundColor: "#ddffee",
  },
  main__title: {
    width: "100%",
    height: "10%",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  main__title__text: {
    fontSize: 40,
    fontFamily: "verdana",
  },
  // container for the display component
  main__display: {
    width: "100%",
    height: "30%",
    borderWidth: 1,
  },
  main__display__title: {
    width: "100%",
    height: "30%",
    justifyContent: "center",
    alignItems: "center",
  },
  main__display__title__text: {
    fontSize: 35,
    fontFamily: "verdana",
  },
  main__display__value: {
    width: "100%",
    height: "50%",
    justifyContent: "center",
    alignItems: "center",
  },
  main__display__value__number: {
    fontSize: 100,
    fontFamily: "verdana",
  },
  main__display__description: {
    width: "100%",
    height: "20%",
    alignItems: "center",
  },
  main__display__description__text: {
    fontSize: 25,
    fontFamily: "verdana",
  },
  // container for the control panel
  main__controls: {
    width: "100%",
    height: "30%",
    flexDirection: "row",
  },
  main__controls__columnEdge: {
    width: "30%",
    height: "100%",
  },
  main__controls__columnMiddle: {
    width: "40%",
    height: "100%",
  },
  U__button: {
    width: "100%",
    height: "50%",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  U__image: {
    width: "70%",
    height: "70%",
    resizeMode: "contain",
  },
});
