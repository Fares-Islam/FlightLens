import { autoPopupContent, autoPopupService } from "./autoPopup";
import handleFlightData from "./handleFlightData";

if (typeof document !== "undefined") {
  // Content script Environment

  autoPopupContent();
  void handleFlightData();
} else {
  // Service Worker Environment

  autoPopupService();
}
