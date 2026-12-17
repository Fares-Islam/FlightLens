import { Card, Divider, Typography } from "@mui/material";

export default function Main() {
  return (
    <>
      <Card
        sx={{
          justifySelf: "center",
          alignSelf: "center",
          width: "90%",
          height: "90%",
          overflowY: "auto",
        }}
      >
        <Typography variant="h1" sx={{ p: 1, fontSize: "24px", textAlign: "center" }}>
          Main
        </Typography>
        <Divider />
        <Typography variant="body1" sx={{ textAlign: "center" }}>
          ICAO to ICAO ?to ICAO
        </Typography>
        <Card sx={{ p: 1, my: 1 }}>
          <Typography variant="body1">General</Typography>
          <Divider />
          <Typography variant="body1" sx={{ p: 1 }}>
            Wifi: state
            <br />
            Crash rate: likelihood
            <br />
            Real Cost: x
          </Typography>
        </Card>
        <Card sx={{ p: 1, my: 1 }}>
          <Typography variant="body1" sx={{ p: 1 }}>
            Delays
          </Typography>
          <Divider />
          <Typography variant="body1" sx={{ p: 1 }}>
            Plane arrival delay chance: like
            <br />
            Plane arrival average delay: average
            <br />
            Plane departure delay chance: like
            <br />
            Plane departure average delay: timet
          </Typography>
        </Card>

        <Card sx={{ p: 1, my: 1 }}>
          AI Review
          <Divider />
          review
        </Card>
      </Card>
    </>
  );
}
