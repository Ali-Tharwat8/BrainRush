




import { useState } from "react";
import { 
  ShieldAlert, 
  CheckCircle, 
  Ban, 
  Search 
} from "lucide-react";
import { format } from "date-fns"; 

// UI Components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Import the Hook we created above
import { useReports } from "@/hooks/Admin/useReports"; 



export const ViewReports = () => {
  const { reports, handleReportAction } = useReports();
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter Logic
  const filteredReports = reports.filter((r) => {
    const matchesSearch =
      r.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.reporter.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.content.toLowerCase().includes(searchTerm.toLowerCase());

    // Filter matches DB values
    const matchesStatus = filter === "all" ? true : r.status === filter;

    return matchesSearch && matchesStatus;
  });

  const pendingCount = reports.filter(r => r.status === 'pending').length;

  return (
    <div className="min-h-screen bg-background p-8 space-y-8 animate-fade-in">

      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 text-red-500" />
            Reports
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage user reports and enforce community guidelines.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="flex gap-4">
            <Card className="bg-red-500/10 border-red-500/20 w-40">
                <CardContent className="p-4 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-red-500">{pendingCount}</span>
                    <span className="text-xs text-red-400 uppercase tracking-wider">Pending</span>
                </CardContent>
            </Card>
            <Card className="bg-white/5 border-white/10 w-40">
                <CardContent className="p-4 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-white">{reports.length}</span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Total</span>
                </CardContent>
            </Card>
        </div>
      </div>

      {/* --- FILTERS & TABLE --- */}
      <Card className="bg-black/40 border-white/10 backdrop-blur-md">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div className="flex items-center gap-2">
                <div className="relative w-64">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search users or content..."
                        className="pl-8 bg-white/5 border-white/10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-1 bg-white/5 p-1 rounded-md border border-white/10">
                    {/* Updated Filter Buttons to "accepted" / "rejected" */}
                    {["all", "pending", "accepted", "rejected"].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-3 py-1.5 text-xs font-medium rounded capitalize transition-colors ${
                                filter === f
                                ? "bg-neon-purple text-white shadow-sm"
                                : "text-muted-foreground hover:text-white"
                            }`}
                        >
                            {/* Map DB status to UI labels */}
                            {f === 'accepted' ? 'Resolved' : f === 'rejected' ? 'Dismissed' : f}
                        </button>
                    ))}
                </div>
            </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader className="bg-white/5">
              <TableRow className="hover:bg-transparent border-white/10">
                <TableHead className="w-[100px] text-neon-cyan">Status</TableHead>
                <TableHead className="text-white">Reported User</TableHead>
                <TableHead className="text-muted-foreground">Reporter</TableHead>
                <TableHead className="w-[40%] text-white">Message Evidence</TableHead>
                <TableHead className="text-right text-neon-cyan">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                        No reports found.
                    </TableCell>
                </TableRow>
              ) : (
                filteredReports.map((report) => (
                <TableRow key={report.id} className="border-white/5 hover:bg-white/5 transition-colors">

                  {/* --- FIX: Colors Swapped Here --- */}
                  <TableCell>
                    <Badge variant="outline" className={`
                        capitalize
                        ${report.status === 'pending' ? 'border-yellow-500 text-yellow-500 bg-yellow-500/10' : ''}
                        ${report.status === 'accepted' ? 'border-green-500 text-green-500 bg-green-500/10' : ''}
                        ${report.status === 'rejected' ? 'border-red-500 text-red-500 bg-red-500/10' : ''}
                    `}>
                        {report.status}
                    </Badge>
                  </TableCell>

                  {/* Target User */}
                  <TableCell className="font-medium text-white">
                    {report.target}
                    <div className="text-[10px] text-muted-foreground">Room: {report.roomCode}</div>
                  </TableCell>

                  {/* Reporter */}
                  <TableCell className="text-muted-foreground">
                    {report.reporter}
                    <div className="text-[10px] opacity-50">
                        {report.timestamp && format(new Date(report.timestamp), "MMM d, HH:mm")}
                    </div>
                  </TableCell>

                  {/* Evidence */}
                  <TableCell>
                    <div className="p-2 rounded bg-black/50 border border-white/10 text-sm italic text-white/80">
                        "{report.content}"
                    </div>
                  </TableCell>

                  {/* Actions (Only Visible if PENDING) */}
                  <TableCell className="text-right">
                    {report.status === 'pending' ? (
                        <div className="flex justify-end gap-2">
                            <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 text-green-500 hover:text-green-400 hover:bg-green-500/20"
                                onClick={() => handleReportAction(report.id, "dismiss")}
                                title="Dismiss Report"
                            >
                                <CheckCircle className="h-4 w-4" />
                            </Button>
                            <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 text-red-500 hover:text-red-400 hover:bg-red-500/20"
                                onClick={() => handleReportAction(report.id, "ban")}
                                title="Ban User"
                            >
                                <Ban className="h-4 w-4" />
                            </Button>
                        </div>
                    ) : (
                        <span className="text-xs text-muted-foreground italic">
                            Action taken
                        </span>
                    )}
                  </TableCell>
                </TableRow>
              )))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
export default ViewReports;