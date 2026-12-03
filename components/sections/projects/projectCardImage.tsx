import { Box, Paper, Typography } from "@mui/material";

export const ProjectCardImage = ({ image }: { image?: string }) => {
  const paddingBottomValue = image ? "56.25%" : "30%";

  return (
    <Box
      component={Paper}
      sx={{
        position: 'relative',
        width: '87.1%',
        paddingBottom: paddingBottomValue,
        overflow: 'hidden',
        borderBottomLeftRadius: "0",
        borderBottomRightRadius: "0",
        backgroundColor: image ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.5)',
      }}
    >
      {image ? (
        <img
          src={image}
          alt="Project Image"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            position: 'absolute',
            top: '0',
            left: '0',
          }}
        />
      ) : (
        <Typography
          variant="h6"
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontFamily: "Koulen",
            letterSpacing: "0.05em",
            color: "white",
            textAlign: 'center',
            width: '100%',
          }}
        >
          Image not available
        </Typography>
      )}
    </Box>
  );
};
