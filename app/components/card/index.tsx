import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import TimerOutlinedIcon from "@mui/icons-material/TimerOutlined";
import ScoreboardOutlinedIcon from "@mui/icons-material/ScoreboardOutlined";
import { formatTime } from "@/app/utilities/formatTime";
import { formatDuration, formatTimeLimit, getRunTime } from "@/app/utilities/formatDuration";
import { Result } from "@/app/events/[year]/[slug]/EventResultsClient";
import { TCategory } from "@/lib/db";
import Badge from "@mui/material/Badge";

const debug = 0;

interface ResultCardProps {
  index: number;
  title: string;
  startingPlace: string | null;
  completionTime: string | null;
  startTime: string | null;
  entries: Result[];
  categories?: TCategory[];
}

// One line per distinct time limit of the categories in the start group. The
// category name is only added if the categories have different limits.
function displayTimeLimits(categories: TCategory[]) {
  const limits = categories
    .map((category) => ({ name: category.categoryname, limit: formatTimeLimit(category.timelimitmin, category.timelimitmax) }))
    .filter((entry): entry is { name: string | null; limit: string } => entry.limit !== null);
  const distinctLimits = Array.from(new Set(limits.map((entry) => entry.limit)));

  if (distinctLimits.length <= 1) {
    return distinctLimits.map((limit) => `Zeitvorgabe: ${limit}`);
  }

  return Array.from(new Set(limits.map((entry) => (entry.name ? `Zeitvorgabe ${entry.name}: ${entry.limit}` : `Zeitvorgabe: ${entry.limit}`))));
}

function displayRatings(entries: Result) {
  return [
    ["HS", entries.rating1],
    ["S1", entries.rating2],
    ["S2", entries.rating3],
    ["S3", entries.rating4],
    ["S4", entries.rating5],
    ["S5", entries.rating6],
    ["S6", entries.rating7],
    ["S7", entries.rating8],
    [" / HS", entries.mainrefereedeductionjustification],
  ]
    .filter(([, rating]) => rating !== null)
    .map(([label, rating]) => `${label}: ${rating}`)
    .join(" - ");
}

export default function ResultCard({ index, title, startingPlace, startTime, completionTime, entries, categories = [] }: ResultCardProps) {
  const timeLimits = displayTimeLimits(categories);

  return (
    <Card
      variant="outlined"
      sx={{
        minWidth: { xs: "350px", md: "425px" },
        maxWidth: "600px",
        minHeight: "100px",
        display: "flex",
        flexDirection: "column",
        boxShadow: 3,
        flex: "1 1 0px",
      }}
    >
      <CardContent sx={{ padding: "0px" }}>
        <Box sx={{ display: "flex", flexDirection: "row", bgcolor: "secondary.main", padding: "8px" }}>
          <Avatar
            sx={{
              marginRight: "16px",
              bgcolor: "primary.main",
            }}
          >
            {startingPlace}
          </Avatar>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography
              variant="h6"
              sx={{
                color: "secondary.contrastText",
              }}
            >
              {title}
            </Typography>
            {timeLimits.map((timeLimit) => (
              <Typography
                key={timeLimit}
                variant="body2"
                sx={{
                  color: "secondary.contrastText",
                  fontSize: "0.8rem",
                }}
              >
                {timeLimit}
              </Typography>
            ))}
            <Typography
              variant="body2"
              sx={{
                color: "secondary.contrastText",
                fontSize: "0.8rem",
              }}
            >
              {completionTime !== null ? `Abschluss: ${formatTime(completionTime)} Uhr` : `Geplanter Start: ${formatTime(startTime ?? "")} Uhr`}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            padding: "8px 8px",
          }}
        >
          {entries.map((entry, idx) => {
            const runTime = getRunTime(entry.startingtime, entry.endingtime);
            if (debug > 0)
              console.log(
                "ResultCard/entry: ",
                entry.mainrefereededuction,
                entry.mainrefereededuction && entry.mainrefereededuction > 0 ? entry.mainrefereededuction : "-",
              );
            return (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  margin: "0px",
                  padding: { xs: "4px 0px", md: "8px 16px" },
                  borderRadius: "4px",
                }}
                key={idx}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    flex: 1,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      marginRight: "12px",
                      border: "1px solid rgb(200,200,200)",
                      bgcolor: entry.placement === 1 ? "gold" : entry.placement === 2 ? "silver" : entry.placement === 3 ? "#cd7f32" : "white",
                      color: entry.placement && entry.placement <= 3 ? "black" : "black",
                      fontWeight: "semibold",
                    }}
                  >
                    {completionTime !== null ? entry.notshowedup ? "nE" : entry.placement : <PersonOutlineOutlinedIcon />}
                  </Avatar>
                  <Box>
                    <Typography
                      variant="body1"
                      sx={{
                        color: "text.primary",
                        fontWeight: "500",
                      }}
                    >
                      {entry.name} - {entry.club}
                    </Typography>
                    {completionTime !== null && (
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          fontSize: "0.8rem",
                        }}
                      >
                        {displayRatings(entry)}
                      </Typography>
                    )}
                  </Box>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  {runTime !== null && (
                    <>
                      <TimerOutlinedIcon titleAccess="Gelaufene Zeit" sx={{ fontSize: "1.1rem", color: "text.secondary" }} />
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          marginRight: "8px",
                        }}
                      >
                        {formatDuration(runTime)}
                      </Typography>
                    </>
                  )}
                  <ScoreboardOutlinedIcon titleAccess="Endergebnis" sx={{ fontSize: "1.1rem", color: "text.secondary" }} />
                  <Typography
                    variant="body1"
                    sx={{
                      color: "text.primary",
                      fontWeight: "bold",
                      fontSize: "1.1rem",
                      minWidth: "45px",
                    }}
                  >
                    {entry.reasonForDecision !== undefined ? (
                      <Badge badgeContent={entry.reasonForDecision} color="primary">
                        {entry.finalscore?.toFixed(2)}
                      </Badge>
                    ) : (
                      entry.finalscore?.toFixed(2) || "-"
                    )}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
}
