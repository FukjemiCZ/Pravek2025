import { Box, Typography, Button, Card, CardContent } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { EVENT_CONFIG } from "@/app/event-config";
import { CURRENT_BENEFICIARY } from "@/app/story-config";

export default function CharityTeaser() {
  const photo = CURRENT_BENEFICIARY.photos[0];

  return (
    <Card sx={{ p: 2, borderRadius: 3 }}>
      <CardContent>
        <Typography variant="overline" color="primary" fontWeight={700}>
          Benefiční příběh {EVENT_CONFIG.year}
        </Typography>

        <Typography variant="h5" fontWeight={700} gutterBottom>
          {CURRENT_BENEFICIARY.name}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 3,
            alignItems: { sm: "center" },
          }}
        >
          <Box sx={{ width: { xs: "100%", sm: 280 }, flexShrink: 0 }}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 600px) 100vw, 280px"
              style={{ width: "100%", height: "auto", borderRadius: 12, display: "block" }}
            />
          </Box>

          <Typography variant="body1" color="text.secondary">
            {CURRENT_BENEFICIARY.teaser}
          </Typography>
        </Box>

        <Box mt={2}>
          <Button
            component={Link}
            href="/charity#beneficient"
            variant="contained"
            color="primary"
            size="large"
          >
            Zobrazit benefiční příběh
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
