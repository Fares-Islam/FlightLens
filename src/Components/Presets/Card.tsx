import { Card, Divider } from "@mui/material";
import Typography from "@mui/material/Typography";

export default function CardPreset() {
  return (
    <>
      <Card sx={{ justifySelf: "center", alignSelf: "center", width: "80%" }}>
        <Typography variant="h1">
          Title
        </Typography>
        <Divider />
        <Typography variant="body1">
          Text
          <br />
        </Typography>
      </Card>
    </>
  );
}
