using Microsoft.AspNetCore.Mvc.RazorPages;
using SiteJenskaiaEnergia.Services;

namespace SiteJenskaiaEnergia.Pages;

public class MemesModel : PageModel
{
    public IReadOnlyList<MemeItem> Memes => MemeCatalog.All;

    public void OnGet()
    {
    }
}
