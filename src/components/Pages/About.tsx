import { Card, Divider, Link } from "@mui/material";
import Typography from "@mui/material/Typography";

export default function About() {
  return (
    <>
      <Card sx={{ justifySelf: "center", alignSelf: "center", width: "80%" }}>
        <Typography variant="h1" sx={{ p: 1, fontSize: "24px", textAlign: "center" }}>
          About
        </Typography>
        <Divider />
        <Typography variant="body1" sx={{ p: 1 }}>
          This is a simple extension to provide more information about flights when browsing flights
          on Google Flights.
          <br />
          <br />
          Contact email: fofo7760@live.com
          <br />
          Github: <Link href="https://github.com/fares-islam">https://github.com/fares-islam</Link>
        </Typography>
      </Card>
    </>
  );
}
