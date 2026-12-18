# Graph Report - fixer-backend  (2026-12-18)

## Corpus Check
- 374 files · ~222,925 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .example 3, .conf 1)

## Summary
- 3662 nodes · 10170 edges · 240 communities (107 shown, 133 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 513 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8fed1ca1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- job-completion.service.ts
- email.service.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- technician-platform.module.ts
- TechniciansService
- appliance.dto.ts
- bookings.service.ts
- FeedbackController
- technician-schedule.ts
- auth.module.ts
- leads.service.ts
- technician-jobs.controller.ts
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- visits.service.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- UsersService
- elasticsearch
- TechnicianOnboardingController
- bill-email.service.ts
- PartOrdersService
- .buildQuote
- JobCompletionService
- TechnicianPartRequestsController
- GstBreakdownDto
- TechnicianAuthService
- CasePromiseController
- build-shop-api-docx.py
- scripts
- ApiOperation
- mongoose
- elasticsearch
- compilerOptions
- AuthService
- checkout.service.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- SparePartsService
- technician-jobs.controller.ts
- erp.service.ts
- PerformanceSummaryController
- shop-part-help.service.spec.ts
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- create-part-order.dto.ts
- wishlist.dto.ts
- JobSheetService
- steps
- performance-summary.service.ts
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- ops-queue.service.ts
- NotificationsController
- UpdateServiceablePincodeDto
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- technicians.service.ts
- .update
- seed-spare-parts.js
- Prop
- paths.ts
- home-data.integration.spec.ts
- PartOrdersController
- app.controller.ts
- TechnicianJobsService
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- admin.service.ts
- ServicesService
- AddCartItemDto
- VisitsController
- TechnicianSparePartsController
- TechnicianPartRequestOperationDto
- job-sheet-defaults.ts
- RecordSettlementPaymentDto
- AdminController
- UpdateOrderBillDto
- OffersService
- jest
- booking-change-history.ts
- AppliancesService
- SparePartsController
- fix-spare-part-unit-prices.js
- eslint.config.mjs
- erp-scope.spec.ts
- case-promise.service.ts
- part-order.schema.ts
- SettlementsService
- .populateBookingDetail
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EarningsService
- ServiceablePincodesService
- @nestjs/schedule
- InstallationController
- fixxer-autodeploy.sh
- settlements.service.ts
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- UpdateOpsPendingWorkDto
- overrides
- quality-checks.sh
- assertValidCalendarDate
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- TechnicianVerificationService
- .generateInvoiceData
- settlement.ts
- BookingsController
- SubmitFeedbackDto
- FeedbackService
- .bulkUpload
- EmailPreviewController
- UpdateFeedbackFollowUpDto
- part-orders.service.ts
- UpdateOpsSettingsDto
- .findOne
- SearchService
- ref_fs
- FeedbackFollowUpQueryDto
- OpsController
- image-urls.ts
- .rescheduleSlot
- SettlementStatus
- bookings.controller.ts
- OpsSettingsService
- ops-settings.service.ts
- ErpController
- OtpService
- search.module.ts
- CreateServiceablePincodeDto
- .create
- seed-admin.js
- Prop

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 168 edges
2. `mongoose` - 147 edges
3. `@nestjs/mongoose` - 144 edges
4. `BookingsService` - 90 edges
5. `CurrentTechnician` - 62 edges
6. `BookingDocument` - 60 edges
7. `Booking` - 58 edges
8. `AdminController` - 58 edges
9. `Roles()` - 57 edges
10. `@nestjs/swagger` - 54 edges

## Surprising Connections (you probably didn't know these)
- `computeInvoiceTotals()` --calls--> `breakdownInvoice()`  [EXTRACTED]
  src/part-orders/part-orders.service.ts → src/gst/gst.engine.ts
- `ErpController` --references--> `Roles()`  [EXTRACTED]
  src/erp/erp.controller.ts → src/auth/decorators/roles.decorator.ts
- `istDayRange()` --calls--> `serviceDayKey()`  [EXTRACTED]
  src/erp/erp.service.ts → src/technician-engine/technician-schedule.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts

## Import Cycles
- None detected.

## Communities (240 total, 133 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.12
Nodes (4): parseServiceDay(), toSlot(), BranchScopedRequest, istDayRange()

### Community 3 - "bookings.service.ts"
Cohesion: 0.08
Nodes (22): @nestjs/mongoose, GstService, Service, ServiceDocument, ServiceSchema, SubCategory, SubCategorySchema, NotificationDispatchService (+14 more)

### Community 4 - "job-completion.service.ts"
Cohesion: 0.07
Nodes (18): INVENTORY_PART_COMMISSION_RATE, JOINING_FEE_AMOUNT, ONBOARDING_CALL_COST, ONBOARDING_EVENTS, PAYMENT_GATEWAY, SELF_PART_PLATFORM_FEE, AllowedPincode, AllowedPincodeDocument (+10 more)

### Community 5 - "email.service.ts"
Cohesion: 0.08
Nodes (17): RFC-2047, AzureEmailService, EmailOtpService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService, encodeAddress() (+9 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.10
Nodes (22): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, VERIFIED_GST_BY_CATEGORY, ApplianceType (+14 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (56): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+48 more)

### Community 10 - "technician-platform.module.ts"
Cohesion: 0.07
Nodes (24): AdminModule, AppModule, AuthModule, BookingsModule, CasePromiseModule, CasePromise, CasePromiseSchema, CustomerAppliancesModule (+16 more)

### Community 11 - "TechniciansService"
Cohesion: 0.05
Nodes (5): activeJobQuery(), RejectApplicationDto, TechniciansController, build(), TechniciansService

### Community 12 - "appliance.dto.ts"
Cohesion: 0.23
Nodes (16): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+8 more)

### Community 13 - "bookings.service.ts"
Cohesion: 0.05
Nodes (22): BookingSlotShiftScheduler, AssignSlotInput, BookingsService, formatSequentialInvoiceNumber(), getServiceNow(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES (+14 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.10
Nodes (31): formatIstHm(), TERMINAL_BOOKING_STATUSES, assertNotInPast(), assertValidSlot(), cascade(), freeSlots(), holdingWindowsSorted(), holdsSlot() (+23 more)

### Community 16 - "auth.module.ts"
Cohesion: 0.20
Nodes (8): EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema, JwtStrategy, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "technician-jobs.controller.ts"
Cohesion: 0.36
Nodes (5): @nestjs/common, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 19 - "technician-engine.ts"
Cohesion: 0.12
Nodes (32): assertAssignableTechnician(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob(), assertCanEditJobSheet(), assertCanMarkArrival() (+24 more)

### Community 22 - "class-validator"
Cohesion: 0.09
Nodes (5): class-transformer, class-validator, FEEDBACK_FOLLOW_UP_STATUSES, ShopPartHelpQueryDto, SHOP_PART_HELP_STATUSES

### Community 23 - "@nestjs/swagger"
Cohesion: 0.27
Nodes (7): @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH, CreateOfferDto

### Community 24 - "admin.controller.ts"
Cohesion: 0.11
Nodes (27): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+19 more)

### Community 25 - "visits.service.ts"
Cohesion: 0.08
Nodes (26): SparePart, SparePartDocument, SparePartSchema, resolveTechnicianId(), JobSheetSaveBody, PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument (+18 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.10
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, axios@^1.16.1, @azure/communication-email@^1.1.0, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0 (+31 more)

### Community 29 - "UsersService"
Cohesion: 0.09
Nodes (10): bcrypt, @nestjs/jwt, AuthTokens, TokenService, OtpSession, RefreshToken, RefreshTokenDocument, UserDocument (+2 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "bill-email.service.ts"
Cohesion: 0.14
Nodes (19): BillEmailService, buildInvoicePdf(), inr(), InvoicePdfInput, partWarrantyNote(), appBase(), BookingMailInput, buildAssignmentEmail() (+11 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.11
Nodes (5): isShopInvoicePosted(), isShopOrderCancellable(), PartOrdersService, PartOrder, PartOrderDocument

### Community 34 - ".buildQuote"
Cohesion: 0.08
Nodes (5): CheckoutController, CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 35 - "JobCompletionService"
Cohesion: 0.14
Nodes (3): JobCompletionController, JobCompletionService, presentCompletionBooking()

### Community 37 - "GstBreakdownDto"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 39 - "CasePromiseController"
Cohesion: 0.11
Nodes (3): branchFilter(), CasePromiseController, CasePromiseService

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "mongoose"
Cohesion: 0.10
Nodes (30): mongodb-memory-server, mongoose, @nestjs/testing, AdditionalChargeSchema, AddressDataSchema, Booking, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntrySchema (+22 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 47 - "checkout.service.ts"
Cohesion: 0.14
Nodes (21): cartLineId(), InstallationOption, ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema (+13 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.14
Nodes (18): SEED_JSON, buildSkuIndex(), loadSeedProducts(), AcStockType, AcStockUploadFile, AcStockUploadItem, CloudinaryManifest, CloudinarySkuManifest (+10 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.07
Nodes (40): DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec, Highlight, PerformanceSpecs, PhysicalSpecs (+32 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.14
Nodes (8): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 56 - "erp.service.ts"
Cohesion: 0.13
Nodes (10): ErpService, SettlementItem, SettlementItemClaimStatus, CLAIMED, FINALIZED, RELEASED, SettlementItemDocument, TechnicianPartRequest (+2 more)

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.09
Nodes (8): PerformanceSummaryController, PerformanceSummaryQueryDto, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService, previousBusinessDate(), windowForBusinessDate()

### Community 58 - "shop-part-help.service.spec.ts"
Cohesion: 0.12
Nodes (10): AppliancesModule, Appliance, ApplianceSchema, GstModule, PartOrdersModule, PartOrderSchema, ShopPartHelpRequest, ShopPartHelpRequestDocument (+2 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.18
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.14
Nodes (4): ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 63 - "wishlist.dto.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 66 - "performance-summary.service.ts"
Cohesion: 0.11
Nodes (29): supertest, Feedback, FeedbackDocument, FeedbackSchema, PerformanceSummaryModule, ACTIVE_BOOKING_STATUSES, DateWindow, PerformanceSummaryGenerationStatus (+21 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.10
Nodes (7): SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopController, ShopMaintenanceGuard, ShopSettingsService

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.20
Nodes (18): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), skuImageDir() (+10 more)

### Community 70 - "ops-queue.service.ts"
Cohesion: 0.15
Nodes (9): OPS_PENDING_REASONS, OpsQueueScheduler, formatAge(), NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService, REASON_PRIORITY (+1 more)

### Community 73 - "dotenv"
Cohesion: 0.17
Nodes (4): dotenv@^17.4.2, serviceablePincodes, dotenv, NON_OCCUPYING

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.28
Nodes (14): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+6 more)

### Community 76 - "technicians.service.ts"
Cohesion: 0.11
Nodes (7): LIVE_JOB_STATUSES, liveJobQuery(), OnboardingAnalyticsService, VerificationDocument, VerificationDocumentDocument, VerificationDocumentSchema, EMPLOYMENT_TYPES

### Community 77 - ".update"
Cohesion: 0.08
Nodes (5): TechnicianEngineService, buildJobsService(), buildProfile(), TechnicianProfileController, TechnicianProfileService

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "Prop"
Cohesion: 0.12
Nodes (17): AdditionalCharge, AddressData, BookingChangeHistoryEntry, GpsLocation, InvoiceData, InvoiceLineSnapshot, JobCompletionData, JobDetails (+9 more)

### Community 80 - "paths.ts"
Cohesion: 0.16
Nodes (27): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+19 more)

### Community 81 - "home-data.integration.spec.ts"
Cohesion: 0.15
Nodes (10): OffersModule, OfferInput, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience, OfferDocument, OfferSchema (+2 more)

### Community 84 - "TechnicianJobsService"
Cohesion: 0.12
Nodes (7): assertAssignmentAccepted(), categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories(), buildService(), presentTechnicianBooking(), TechnicianJobsService

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 87 - "TechnicianDashboardController"
Cohesion: 0.16
Nodes (3): technicianIdQuery(), TechnicianDashboardController, TechnicianDashboardService

### Community 89 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 92 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 96 - "TechnicianPartRequestOperationDto"
Cohesion: 0.25
Nodes (8): CashReceiptDto, AdminCreatePartRequestDto, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, TECHNICIAN_PART_REQUEST_STATUSES

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 98 - "RecordSettlementPaymentDto"
Cohesion: 0.16
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.09
Nodes (3): AdminOffersController, OffersController, OffersService

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking-change-history.ts"
Cohesion: 0.21
Nodes (9): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS (+1 more)

### Community 104 - "AppliancesService"
Cohesion: 0.13
Nodes (8): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesService, ApplianceResponseDto, ShopService

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "erp-scope.spec.ts"
Cohesion: 0.24
Nodes (3): @nestjs/core, BRANCH_SCOPE_KEY, BranchScopeGuard

### Community 110 - "case-promise.service.ts"
Cohesion: 0.33
Nodes (8): CasePromiseQueryDto, CreateCasePromiseDto, UpdateCasePromiseDto, CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES, CasePromiseDocument, CasePromiseStatus, CasePromiseType

### Community 112 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 114 - ".populateBookingDetail"
Cohesion: 0.18
Nodes (3): BookingAuditContext, isTechOccupyingStatus(), isFixxerStaff()

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 121 - "ServiceablePincodesService"
Cohesion: 0.23
Nodes (4): ServiceablePincode, ServiceablePincodeDocument, ServiceablePincodeSchema, ServiceablePincodesService

### Community 122 - "@nestjs/schedule"
Cohesion: 0.16
Nodes (4): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryScheduler, SettlementScheduler

### Community 127 - "settlements.service.ts"
Cohesion: 0.19
Nodes (12): SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING, SUCCESS, AuthenticatedAdmin, businessDate(), isDuplicateKeyError() (+4 more)

### Community 138 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 158 - ".generateInvoiceData"
Cohesion: 0.18
Nodes (11): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+3 more)

### Community 160 - "settlement.ts"
Cohesion: 0.16
Nodes (21): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+13 more)

### Community 173 - "part-orders.service.ts"
Cohesion: 0.19
Nodes (9): ApplianceDocument, plainText(), sanitizeContact(), GstPriceMode, GstSupplyType, computeInvoiceTotals(), CreatePartOrderOptions, CUSTOMER_CANCELLABLE (+1 more)

### Community 179 - "ref_fs"
Cohesion: 0.38
Nodes (5): main(), MappingEntry, parseArgs(), PlanRow, validateEntry()

### Community 182 - "image-urls.ts"
Cohesion: 0.60
Nodes (5): filterAndRankImageUrls(), imageContentKey(), isProductImageUrl(), isRejectedImageUrl(), upscaleMarketplaceImageUrl()

### Community 185 - ".rescheduleSlot"
Cohesion: 0.31
Nodes (4): describeSlotClash(), formatServiceTime(), SlotCheck, SlotEligibility

### Community 186 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 200 - "bookings.controller.ts"
Cohesion: 0.47
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 202 - "ops-settings.service.ts"
Cohesion: 0.33
Nodes (5): DEFAULT_OPS_THRESHOLDS, OPS_SETTINGS_KEY, OpsSettings, OpsSettingsDocument, OpsSettingsSchema

### Community 234 - "search.module.ts"
Cohesion: 0.33
Nodes (4): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX

### Community 238 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 239 - "Prop"
Cohesion: 0.60
Nodes (3): ServicePerformanceBreakdown, ServicePerformanceMetricBreakdown, TechnicianPerformanceBreakdown

## Knowledge Gaps
- **34 isolated node(s):** `DISPUTED`, `MATCHED`, `PENDING`, `APPROVED`, `CANCELLED` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1115 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **133 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `technician-jobs.controller.ts` to `bookings.service.ts`, `job-completion.service.ts`, `email.service.ts`, `spare-parts.service.ts`, `package.json`, `technician-platform.module.ts`, `appliance.dto.ts`, `bookings.service.ts`, `assertValidCalendarDate`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `technician-engine.ts`, `class-validator`, `@nestjs/swagger`, `admin.controller.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `mongoose`, `part-orders.service.ts`, `AuthService`, `checkout.service.ts`, `checkout.service.ts`, `technician-jobs.controller.ts`, `erp.service.ts`, `shop-part-help.service.spec.ts`, `performance-summary.service.ts`, `shop.module.ts`, `ops-queue.service.ts`, `ops-settings.service.ts`, `gst.service.ts`, `technicians.service.ts`, `.update`, `Prop`, `home-data.integration.spec.ts`, `app.controller.ts`, `TechnicianJobsService`, `auth.controller.ts`, `admin.service.ts`, `search.module.ts`, `erp-scope.spec.ts`, `case-promise.service.ts`, `ServiceablePincodesService`, `@nestjs/schedule`, `settlements.service.ts`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **What connects `DISPUTED`, `MATCHED`, `PENDING` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.11724137931034483 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `mongoose` to `bookings.service.ts`, `job-completion.service.ts`, `spare-parts.service.ts`, `package.json`, `technician-platform.module.ts`, `TechniciansService`, `appliance.dto.ts`, `bookings.service.ts`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `settlement.ts`, `part-orders.service.ts`, `checkout.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `erp.service.ts`, `shop-part-help.service.spec.ts`, `seed-5000-parts.js`, `performance-summary.service.ts`, `shop.module.ts`, `ops-queue.service.ts`, `dotenv`, `seed-spare-parts-v2.js`, `ops-settings.service.ts`, `technicians.service.ts`, `.update`, `seed-spare-parts.js`, `Prop`, `home-data.integration.spec.ts`, `TechnicianJobsService`, `seed.js`, `booking-change-history.ts`, `fix-spare-part-unit-prices.js`, `erp-scope.spec.ts`, `seed-admin.js`, `case-promise.service.ts`, `part-order.schema.ts`, `seed-services.js`, `seed-appliances.js`, `ServiceablePincodesService`, `settlements.service.ts`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07603603603603604 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `@nestjs/swagger` to `ShopPartHelpController`, `AppliancesController`, `TechniciansService`, `leads.service.ts`, `TechnicianPlatformAdminController`, `admin.controller.ts`, `CustomerAppliancesService`, `CasePromiseController`, `EmailPreviewController`, `ApiOperation`, `OpsController`, `.update`, `PerformanceSummaryController`, `.listFeedback`, `ErpController`, `ServicesService`, `VisitsController`, `AdminController`, `OffersService`, `.submit`, `.create`, `SettlementsService`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `job-completion.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07152496626180836 - nodes in this community are weakly interconnected._