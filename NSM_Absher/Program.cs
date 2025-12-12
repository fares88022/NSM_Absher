using Microsoft.EntityFrameworkCore;
using NSM_Absher.Data;
using NSM_Absher.Repositories;
using NSM_Absher.Services;
using NSM_Absher.Hubs;
using Microsoft.AspNetCore.Localization;
using System.Globalization;
using Microsoft.AspNetCore.Mvc.Razor;

var builder = WebApplication.CreateBuilder(args);

// 1. Database
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// 2. Repositories
builder.Services.AddScoped<ISOSRequestRepository, SOSRequestRepository>();
builder.Services.AddScoped<ISafetyAlertRepository, SafetyAlertRepository>();
builder.Services.AddScoped<IPoliceStationRepository, PoliceStationRepository>();
builder.Services.AddScoped<IHospitalRepository, HospitalRepository>();
builder.Services.AddScoped<IPatrolUnitRepository, PatrolUnitRepository>();

// 3. Services
builder.Services.AddScoped<ISOSService, SOSService>();

// 4. SignalR
builder.Services.AddSignalR();

// 5. Localization
builder.Services.AddLocalization(options => options.ResourcesPath = "Resources");

builder.Services.AddControllersWithViews()
    .AddViewLocalization(LanguageViewLocationExpanderFormat.Suffix)
    .AddDataAnnotationsLocalization();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

// 6. Localization Middleware
var supportedCultures = new[] { "ar", "en" };
var localizationOptions = new RequestLocalizationOptions()
    .SetDefaultCulture("ar")
    .AddSupportedCultures(supportedCultures)
    .AddSupportedUICultures(supportedCultures);

localizationOptions.RequestCultureProviders = new List<IRequestCultureProvider>
{
    new QueryStringRequestCultureProvider(),
    new CookieRequestCultureProvider(),
    new AcceptLanguageHeaderRequestCultureProvider() 
};

foreach (var cultureName in supportedCultures)
{
    var cultureInfo = new CultureInfo(cultureName);
    cultureInfo.NumberFormat.NumberDecimalSeparator = ".";
    cultureInfo.NumberFormat.CurrencyDecimalSeparator = ".";
    
    // Ensure both supported cultures use the custom number format
    localizationOptions.SupportedCultures.FirstOrDefault(c => c.Name == cultureName).NumberFormat = cultureInfo.NumberFormat;
    localizationOptions.SupportedUICultures.FirstOrDefault(c => c.Name == cultureName).NumberFormat = cultureInfo.NumberFormat;
}

// Ensure the default request culture also respects this
localizationOptions.DefaultRequestCulture = new RequestCulture(new CultureInfo("ar") { NumberFormat = { NumberDecimalSeparator = "." } });

app.UseRequestLocalization(localizationOptions);

app.UseAuthorization();

// app.MapStaticAssets();

app.MapControllerRoute(
    name: "areas",
    pattern: "{area:exists}/{controller=Home}/{action=Index}/{id?}");

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.MapHub<SafetyHub>("/safetyHub");

// Seed Data (Simulated)
using (var scope = app.Services.CreateScope())
{
    // In real app, call context.Database.Migrate();
    // var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    // context.Database.EnsureCreated();
}

app.Run();
