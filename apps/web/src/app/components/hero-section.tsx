// src/app/components/hero-section.tsx
"use client";

import * as React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
} from "@mui/material";
import DynamicButton from "@/app/components/dynamic-button";
import { EVENT_CONFIG } from "@/app/event-config";
import { CURRENT_BENEFICIARY } from "@/app/story-config";

const REGISTRATION_OPEN_DATE = new Date(EVENT_CONFIG.registrationOpenDateTimeIso);

export default function HeroSection() {
  const [openPayment, setOpenPayment] = React.useState(false);
  const [isRegistrationOpen, setIsRegistrationOpen] = React.useState(false);

  React.useEffect(() => {
    setIsRegistrationOpen(Date.now() >= REGISTRATION_OPEN_DATE.getTime());
  }, []);

  const handleRegister = () => {
    if (!isRegistrationOpen) return;

    window.open(
      "https://prihlaseni.pravek-v-raji.cz",
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handlePaymentOpen = () => {
    if (!isRegistrationOpen) return;

    setOpenPayment(true);
  };
  const handlePaymentClose = () => setOpenPayment(false);

  return (
    <Box
      id="home"
      sx={{
        backgroundColor: (theme) =>
          theme.palette.mode === "light" ? "#F7F3EE" : "#2C3E50",
        textAlign: "center",
        py: 5,
        px: 2,
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h3" component="h1" gutterBottom>
          {EVENT_CONFIG.name} {EVENT_CONFIG.year}
        </Typography>

        <Typography variant="h6" gutterBottom>
          {EVENT_CONFIG.dateLabel} &nbsp;|&nbsp; {EVENT_CONFIG.location}
        </Typography>

        <Typography variant="h6" gutterBottom>
          ve spolupráci se Sportovní klub ČSV & spol.
        </Typography>

        {/* HLAVNÍ CTA */}
        <Box mt={3}>
          <Button
            variant="contained"
            color="primary"
            sx={{ m: 1 }}
            onClick={handleRegister}
            disabled={!isRegistrationOpen}
          >
            Přihlásit se
          </Button>

          <Button
            variant="outlined"
            color="primary"
            sx={{ m: 1 }}
            onClick={handlePaymentOpen}
            disabled={!isRegistrationOpen}
          >
            Zaplatit startovné
          </Button>

          {!isRegistrationOpen && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Přihlášky a platba startovného budou spuštěny {EVENT_CONFIG.registrationOpenDateLabel}.
            </Typography>
          )}

          {/* EXISTUJÍCÍ DYNAMIC BUTTONY */}
          <DynamicButton buttonId="support" sx={{ m: 1 }} />
          <DynamicButton buttonId="nav" sx={{ m: 1 }} />
          <DynamicButton buttonId="startovka" sx={{ m: 1 }} />
        </Box>

        {/* SOCIÁLNÍ SÍTĚ */}
        <Box mt={4}>
          <DynamicButton
            buttonId="facebook"
            variantType="iconButton"
            iconButtonProps={{
              size: "large",
              "aria-label": "Facebook",
            }}
          />
          <DynamicButton
            buttonId="instagram"
            variantType="iconButton"
            iconButtonProps={{
              size: "large",
              "aria-label": "Instagram",
            }}
          />
        </Box>
      </Container>

      {/* DIALOG – PLATBA STARTOVNÉHO */}
      <Dialog
        open={openPayment}
        onClose={handlePaymentClose}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Platba startovného / finanční podpora</DialogTitle>

        <DialogContent sx={{ textAlign: "center" }}>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Pro platbu startovného a finanční podporu použijte prosím následující
            údaje:
          </Typography>

          {/* QR KÓD */}
          <Box
            component="img"
            src={`https://www.pravek-v-raji.cz/img/qr${EVENT_CONFIG.year}.png`}
            alt="QR kód – platba startovného"
            sx={{
              width: "100%",
              maxWidth: 260,
              mx: "auto",
              mb: 3,
              display: "block",
            }}
          />

          {/* PLATEBNÍ ÚDAJE */}
          <Box
            sx={{
              textAlign: "left",
              bgcolor: "action.hover",
              p: 2,
              borderRadius: 2,
              mb: 2,
            }}
          >
            <Typography variant="body2">
              <strong>Číslo účtu:</strong>
              <br />
              2887773010 / 3030
            </Typography>

            <Typography variant="body2" sx={{ mt: 1 }}>
              <strong>Poznámka:</strong>
              <br />
              Pravěk Pro {CURRENT_BENEFICIARY.nameAccusative} {EVENT_CONFIG.year} + jméno příjmení
            </Typography>
          </Box>

          {/* INFORMACE O ČÁSTCE */}
          <Typography variant="body2" sx={{ mt: 2 }}>
            Startovné je stanoveno na <strong>minimálně 600 Kč</strong>, ale velmi
            oceníme, pokud se rozhodnete přispět vyšší částkou.
          </Typography>

          <Typography variant="body2" sx={{ mt: 1 }}>
            Vaše štědrost pomůže {CURRENT_BENEFICIARY.nameDative} tam, kde je to nejvíce potřeba.
            <br />
            <strong>Děkujeme za vaši podporu.</strong>
          </Typography>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
